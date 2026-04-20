'use client'

import { useState, useRef, useEffect } from 'react'
import type { KeyboardEvent, ChangeEvent } from 'react'
import { NavigationBar } from '@/components/layout'
import { Button, Field } from '@/components/ui'
import {
  PERSONAL_QUESTIONS,
  GUIDELINES_TEXT,
  MANDATORY_KRAS,
  NARRATIVE_QUESTIONS,
} from './questions'
import type { Question } from './questions'

// ─── Types ─────────────────────────────────────────────────────────────────

interface Msg {
  id: string
  role: 'bot' | 'user'
  content: string
  answerId?: string
}

type Phase =
  | { tag: 'personal'; idx: number }
  | { tag: 'guidelines' }
  | { tag: 'kra-fixed'; idx: number }
  | { tag: 'kra-optional-prompt'; count: number }
  | { tag: 'kra-optional-rating'; name: string; count: number }
  | { tag: 'narrative'; idx: number }
  | { tag: 'done' }

// ─── Helpers ───────────────────────────────────────────────────────────────

const uid = () => Math.random().toString(36).slice(2, 9)

const bot = (content: string): Msg => ({ id: uid(), role: 'bot', content })
const usr = (content: string, answerId: string): Msg => ({ id: uid(), role: 'user', content, answerId })

function renderMd(text: string) {
  return text.split('\n').flatMap((line, li) => {
    const parts = line.split(/(\*\*[^*]+\*\*)/).map((p, pi) =>
      p.startsWith('**') && p.endsWith('**')
        ? <strong key={`${li}-${pi}`}>{p.slice(2, -2)}</strong>
        : <span key={`${li}-${pi}`}>{p}</span>
    )
    return li === 0 ? parts : [<br key={`br-${li}`} />, ...parts]
  })
}

function kraQuestion(name: string, id: string): Question {
  return {
    id,
    text: `How would you rate your performance on **${name}**?`,
    type: 'rating',
    hint: '1 = Poor  ·  2 = Needs Improvement  ·  3 = Good  ·  4 = Very Good  ·  5 = Outstanding',
    ratingOptions: [1, 2, 3, 4, 5],
  }
}

const WELCOME =
  "Welcome to the **Ascendum Performance Appraisal**. I'll guide you through the process step by step.\n\n" +
  'You can edit any previous answer by clicking the **pencil icon** next to it. ' +
  'Type **"Start over"** at any time to restart.\n\n' +
  "Let's begin."

// ─── Component ─────────────────────────────────────────────────────────────

export default function AppraisalPage() {
  const [phase, setPhase] = useState<Phase>({ tag: 'personal', idx: 0 })
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [messages, setMessages] = useState<Msg[]>([])
  const [editId, setEditId] = useState<string | null>(null)
  const [editVal, setEditVal] = useState('')
  const [input, setInput] = useState('')
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setMessages([bot(WELCOME), bot(PERSONAL_QUESTIONS[0].text)])
  }, [])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  function currentQ(): Question | null {
    switch (phase.tag) {
      case 'personal':
        return PERSONAL_QUESTIONS[phase.idx] ?? null
      case 'guidelines':
        return null
      case 'kra-fixed': {
        const name = MANDATORY_KRAS[phase.idx]
        return name ? kraQuestion(name, `kra-fixed-${phase.idx}`) : null
      }
      case 'kra-optional-prompt':
        return {
          id: `kra-opt-prompt-${phase.count}`,
          text: 'Would you like to add an additional KRA? Type its **name**, or **"done"** to continue.',
          type: 'text',
          placeholder: 'KRA name, or "done"',
        }
      case 'kra-optional-rating':
        return kraQuestion(phase.name, `kra-opt-${phase.count}`)
      case 'narrative':
        return NARRATIVE_QUESTIONS[phase.idx] ?? null
      default:
        return null
    }
  }

  function push(...msgs: Msg[]) {
    setMessages(prev => [...prev, ...msgs])
  }

  function handleSubmit(raw: string) {
    const val = raw.trim()
    if (!val) return
    setInput('')

    if (val.toLowerCase() === 'start over') {
      reset()
      return
    }

    switch (phase.tag) {
      case 'personal': {
        const q = PERSONAL_QUESTIONS[phase.idx]
        setAnswers(a => ({ ...a, [q.id]: val }))
        push(usr(val, q.id))
        const next = phase.idx + 1
        if (next < PERSONAL_QUESTIONS.length) {
          setPhase({ tag: 'personal', idx: next })
          push(bot(PERSONAL_QUESTIONS[next].text))
        } else {
          setPhase({ tag: 'guidelines' })
          push(bot(GUIDELINES_TEXT))
        }
        break
      }

      case 'guidelines': {
        setPhase({ tag: 'kra-fixed', idx: 0 })
        push(
          bot('**Part II — Self Appraisal**\n\nNow let\'s rate your Key Result Areas (KRAs). The first two are mandatory.'),
          bot(kraQuestion(MANDATORY_KRAS[0], 'kra-fixed-0').text),
        )
        break
      }

      case 'kra-fixed': {
        const id = `kra-fixed-${phase.idx}`
        setAnswers(a => ({ ...a, [id]: val }))
        push(usr(`${val} / 5`, id))
        const next = phase.idx + 1
        if (next < MANDATORY_KRAS.length) {
          setPhase({ tag: 'kra-fixed', idx: next })
          push(bot(kraQuestion(MANDATORY_KRAS[next], `kra-fixed-${next}`).text))
        } else {
          setPhase({ tag: 'kra-optional-prompt', count: 0 })
          push(bot('Would you like to add an additional KRA? Type its **name**, or **"done"** to continue.'))
        }
        break
      }

      case 'kra-optional-prompt': {
        if (val.toLowerCase() === 'done' || phase.count >= 6) {
          push(usr('Done', `kra-opt-done-${phase.count}`))
          setPhase({ tag: 'narrative', idx: 0 })
          push(
            bot("Great! Now let's record your narrative responses."),
            bot(NARRATIVE_QUESTIONS[0].text),
          )
        } else {
          setAnswers(a => ({ ...a, [`kra-opt-name-${phase.count}`]: val }))
          push(usr(val, `kra-opt-name-${phase.count}`))
          setPhase({ tag: 'kra-optional-rating', name: val, count: phase.count })
          push(bot(kraQuestion(val, `kra-opt-${phase.count}`).text))
        }
        break
      }

      case 'kra-optional-rating': {
        const id = `kra-opt-${phase.count}`
        setAnswers(a => ({ ...a, [id]: val }))
        push(usr(`${val} / 5`, id))
        const next = phase.count + 1
        if (next >= 6) {
          setPhase({ tag: 'narrative', idx: 0 })
          push(
            bot("You've reached the maximum number of optional KRAs. Moving to the narrative section."),
            bot(NARRATIVE_QUESTIONS[0].text),
          )
        } else {
          setPhase({ tag: 'kra-optional-prompt', count: next })
          push(bot('Would you like to add another KRA? Type its **name**, or **"done"** to continue.'))
        }
        break
      }

      case 'narrative': {
        const q = NARRATIVE_QUESTIONS[phase.idx]
        const display = q.type === 'rating' ? `${val} / ${Math.max(...(q.ratingOptions ?? [5]))}` : val
        setAnswers(a => ({ ...a, [q.id]: val }))
        push(usr(display, q.id))
        const next = phase.idx + 1
        if (next < NARRATIVE_QUESTIONS.length) {
          setPhase({ tag: 'narrative', idx: next })
          push(bot(NARRATIVE_QUESTIONS[next].text))
        } else {
          setPhase({ tag: 'done' })
          push(bot(
            '**Your self-appraisal is complete!**\n\n' +
            'Thank you for completing Part I and Part II. Your responses have been recorded.\n\n' +
            'You can still edit any previous answer by clicking the pencil icon next to it.'
          ))
        }
        break
      }
    }
  }

  function reset() {
    setPhase({ tag: 'personal', idx: 0 })
    setAnswers({})
    setEditId(null)
    setEditVal('')
    setInput('')
    setMessages([bot(WELCOME), bot(PERSONAL_QUESTIONS[0].text)])
  }

  function startEdit(msg: Msg) {
    if (!msg.answerId) return
    setEditId(msg.id)
    setEditVal(answers[msg.answerId] ?? msg.content)
  }

  function saveEdit(msg: Msg) {
    const val = editVal.trim()
    if (!val || !msg.answerId) return
    setAnswers(a => ({ ...a, [msg.answerId!]: val }))
    setMessages(m => m.map(x => x.id === msg.id ? { ...x, content: val } : x))
    setEditId(null)
    setEditVal('')
  }

  const q = currentQ()
  const isDone = phase.tag === 'done'
  const isGuidelines = phase.tag === 'guidelines'
  const isRating = q?.type === 'rating'

  return (
    <div className="flex flex-col h-screen" style={{ background: 'var(--background)' }}>
      <NavigationBar
        variant="default"
        navItems={[]}
        rightSlot={
          <span
            className="font-bold text-[20px] leading-[1.3] tracking-[-0.01em]"
            style={{ color: 'var(--text)' }}
          >
            Performance Appraisal
          </span>
        }
      />

      {/* Chat messages */}
      <div className="flex-1 overflow-y-auto">
        <div
          className="mx-auto flex flex-col py-8"
          style={{
            maxWidth: 800,
            paddingLeft: 'var(--container-padding-large)',
            paddingRight: 'var(--container-padding-large)',
            gap: 'var(--container-padding-tiny)',
          }}
        >
          {messages.map(msg => {
            const isEditing = editId === msg.id

            if (msg.role === 'bot') {
              return (
                <div key={msg.id} className="flex max-w-[85%] self-start">
                  <div
                    className="text-[16px] leading-[1.6]"
                    style={{
                      background: 'var(--container-fill)',
                      border: '1px solid rgba(33,33,33,0.12)',
                      borderRadius: 'var(--container-radius)',
                      padding: 'var(--container-padding-tiny)',
                      color: 'var(--text)',
                    }}
                  >
                    {renderMd(msg.content)}
                  </div>
                </div>
              )
            }

            return (
              <div key={msg.id} className="flex items-start justify-end gap-2 self-end max-w-[85%] group">
                {!isEditing && msg.answerId && (
                  <button
                    onClick={() => startEdit(msg)}
                    title="Edit answer"
                    className="mt-2 opacity-0 group-hover:opacity-60 hover:!opacity-100 transition-opacity shrink-0"
                    style={{ color: 'var(--icon)' }}
                  >
                    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true">
                      <path d="M10.5 2L13 4.5L4.5 13H2V10.5L10.5 2Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
                      <path d="M9 3.5L11.5 6" stroke="currentColor" strokeWidth="1.4" />
                    </svg>
                  </button>
                )}

                {isEditing ? (
                  <div
                    className="flex flex-col gap-2"
                    style={{
                      background: 'var(--container-fill)',
                      border: '1px solid var(--form-border)',
                      borderRadius: 'var(--container-radius)',
                      padding: 'var(--container-padding-tiny)',
                      minWidth: 260,
                    }}
                  >
                    {editVal.length > 80 ? (
                      <Field
                        type="textarea"
                        value={editVal}
                        onChange={(e: ChangeEvent<HTMLTextAreaElement>) => setEditVal(e.target.value)}
                        onKeyDown={(e: KeyboardEvent<HTMLTextAreaElement>) => {
                          if (e.key === 'Escape') setEditId(null)
                        }}
                        autoFocus
                      />
                    ) : (
                      <Field
                        type="text"
                        value={editVal}
                        onChange={(e: ChangeEvent<HTMLInputElement>) => setEditVal(e.target.value)}
                        onKeyDown={(e: KeyboardEvent<HTMLInputElement>) => {
                          if (e.key === 'Enter') { e.preventDefault(); saveEdit(msg) }
                          if (e.key === 'Escape') setEditId(null)
                        }}
                        autoFocus
                      />
                    )}
                    <div className="flex gap-3 items-center justify-end">
                      <button
                        className="text-[13px] opacity-50 hover:opacity-80 transition-opacity"
                        style={{ color: 'var(--text)' }}
                        onClick={() => setEditId(null)}
                      >
                        Cancel
                      </button>
                      <Button
                        variant="primary"
                        label="Save"
                        onClick={() => saveEdit(msg)}
                        style={{ fontSize: 14, padding: '8px 16px' }}
                      />
                    </div>
                  </div>
                ) : (
                  <div
                    className="text-[16px] leading-[1.6] whitespace-pre-wrap"
                    style={{
                      background: 'var(--inverted-background)',
                      borderRadius: 'var(--container-radius)',
                      padding: 'var(--container-padding-tiny)',
                      color: 'var(--inverted-text)',
                    }}
                  >
                    {msg.content}
                  </div>
                )}
              </div>
            )
          })}

          {isDone && (
            <div className="flex justify-center mt-4">
              <Button variant="primary" label="Start over" onClick={reset} />
            </div>
          )}

          <div ref={bottomRef} />
        </div>
      </div>

      {/* Input zone */}
      {!isDone && (
        <div
          className="shrink-0"
          style={{
            borderTop: '1px solid rgba(33,33,33,0.12)',
            background: 'var(--background)',
            padding: 'var(--container-padding-small)',
          }}
        >
          <div
            className="mx-auto flex flex-col gap-3"
            style={{
              maxWidth: 800,
              paddingLeft: 'var(--container-padding-large)',
              paddingRight: 'var(--container-padding-large)',
            }}
          >
            {/* Rating buttons */}
            {isRating && q?.ratingOptions && (
              <div className="flex flex-col gap-2">
                {q.hint && (
                  <p className="text-[13px] opacity-50" style={{ color: 'var(--text)' }}>
                    {q.hint}
                  </p>
                )}
                <div className="flex gap-2 flex-wrap">
                  {q.ratingOptions.map(v => (
                    <Button
                      key={v}
                      variant="primary"
                      label={String(v)}
                      onClick={() => handleSubmit(String(v))}
                      style={{ minWidth: 52, padding: '10px 16px' }}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Guidelines continue button */}
            {isGuidelines && (
              <Button
                variant="primary"
                label="Continue to Part II →"
                onClick={() => handleSubmit('continue')}
                style={{ alignSelf: 'flex-start' }}
              />
            )}

            {/* Text input */}
            {!isGuidelines && (
              <div className="flex gap-3 items-end">
                <div className="flex-1">
                  {q?.type === 'textarea' ? (
                    <Field
                      type="textarea"
                      placeholder={q?.placeholder ?? 'Type your answer…'}
                      value={input}
                      onChange={(e: ChangeEvent<HTMLTextAreaElement>) => setInput(e.target.value)}
                      onKeyDown={(e: KeyboardEvent<HTMLTextAreaElement>) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault()
                          handleSubmit(input)
                        }
                      }}
                    />
                  ) : (
                    <Field
                      type={q?.type === 'email' ? 'email' : 'text'}
                      placeholder={
                        isRating
                          ? 'Or type a number and press Enter…'
                          : (q?.placeholder ?? 'Type your answer…')
                      }
                      value={input}
                      onChange={(e: ChangeEvent<HTMLInputElement>) => setInput(e.target.value)}
                      onKeyDown={(e: KeyboardEvent<HTMLInputElement>) => {
                        if (e.key === 'Enter') {
                          e.preventDefault()
                          handleSubmit(input)
                        }
                      }}
                    />
                  )}
                  {q?.hint && !isRating && (
                    <p className="text-[12px] mt-1 opacity-50" style={{ color: 'var(--text)' }}>
                      {q.hint}
                    </p>
                  )}
                </div>
                <Button
                  variant="primary"
                  label="Send"
                  disabled={!input.trim()}
                  onClick={() => handleSubmit(input)}
                  style={{ flexShrink: 0 }}
                />
              </div>
            )}

            <button
              onClick={reset}
              className="self-start text-[13px] opacity-40 hover:opacity-70 transition-opacity"
              style={{ color: 'var(--text)' }}
            >
              Start over
            </button>
          </div>
        </div>
      )}
    </div>
  )
}


'use client'

import { useEffect, useState } from 'react'
import { LearningShell } from '@/components/learning/LearningShell'
import {
  BookOpen,
  Brain,
  Target,
  Trophy,
  CheckCircle2,
  Briefcase,
  Building2,
} from 'lucide-react'

const initialSubjects = [
  {
    name: 'Java DSA',
    topics: [
      'Arrays', 'Strings', 'Hashing', 'Two Pointers',
      'Sliding Window', 'Stack', 'Queue', 'Linked Lists',
      'Trees', 'Graphs', 'Dynamic Programming',
    ],
  },
  {
    name: 'Python & SQL',
    topics: [
      'Python Basics', 'OOP in Python', 'Functions',
      'NumPy', 'Pandas', 'SQL Queries', 'Joins',
      'Subqueries', 'Window Functions',
    ],
  },
  {
    name: 'AI & Machine Learning',
    topics: [
      'NumPy', 'Pandas', 'Data Preprocessing',
      'Linear Regression', 'Logistic Regression',
      'Decision Trees', 'Random Forest', 'SVM',
      'Model Evaluation',
    ],
  },
  {
    name: 'Core CS',
    topics: [
      'DBMS', 'Operating Systems', 'Computer Networks',
      'OOP Concepts', 'Software Engineering',
    ],
  },
  {
    name: 'Quantitative Aptitude',
    topics: [
      'Percentages', 'Profit and Loss',
      'Ratio and Proportion', 'Time and Work',
      'Time Speed and Distance', 'Averages',
      'Probability', 'Permutations',
    ],
  },
]

const initialCompanies = [
  {
    name: 'HCLTech',
    topics: [
      'Quantitative Aptitude',
      'Percentages',
      'Profit and Loss',
      'Ratio and Proportion',
      'Logical Reasoning',
      'Verbal Ability',
      'Technical MCQs',
      'Programming Fundamentals',
      'DBMS',
      'OOP Concepts',
      'Technical Interview',
      'HR Interview',
    ],
  },
  {
    name: 'Infosys',
    topics: [
      'Quantitative Aptitude',
      'Logical Reasoning',
      'Verbal Ability',
      'Pseudocode',
      'Python Programming',
      'Java Programming',
      'DBMS',
      'Operating Systems',
      'Computer Networks',
      'Technical Interview',
      'HR Interview',
    ],
  },
  {
    name: 'TCS',
    topics: [
      'Numerical Ability',
      'Verbal Ability',
      'Reasoning Ability',
      'Programming Logic',
      'Java Programming',
      'Python Programming',
      'SQL',
      'Coding Practice',
      'DBMS',
      'Technical Interview',
      'HR Interview',
    ],
  },
]

type TopicGroup = {
  name: string
  topics: string[]
}

type Scores = {
  id: number
  test: string
  score: number
  total: number
}

type SavedData = {
  subjects?: TopicGroup[]
  companies?: TopicGroup[]
  scores?: Scores[]
}

const storageKey = 'placement-prep-dashboard-v1'

function countCompleted(topics: string[]) {
  return topics.filter(topic => topic.startsWith('✓ ')).length
}

function getProgress(topics: string[]) {
  if (!topics.length) return 0
  return Math.round(countCompleted(topics) / topics.length * 100)
}

export default function PlacementPrepDashboard() {
  const [subjects, setSubjects] = useState<TopicGroup[]>(initialSubjects)
  const [companies, setCompanies] = useState<TopicGroup[]>(initialCompanies)
  const [scores, setScores] = useState<Scores[]>([])

  const [testName, setTestName] = useState('')
  const [score, setScore] = useState('')
  const [total, setTotal] = useState('100')

  const [loaded, setLoaded] = useState(false)

  // Load saved dashboard data.
  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey)

      if (saved) {
        const data: SavedData = JSON.parse(saved)

        if (Array.isArray(data.subjects)) {
          setSubjects(data.subjects)
        }

        if (Array.isArray(data.companies)) {
          setCompanies(data.companies)
        }

        if (Array.isArray(data.scores)) {
          setScores(data.scores)
        }
      }
    } catch {
      console.warn('Could not load placement preparation data.')
    }

    setLoaded(true)
  }, [])

  // Save dashboard data automatically.
  useEffect(() => {
    if (!loaded) return

    try {
      localStorage.setItem(
        storageKey,
        JSON.stringify({ subjects, companies, scores })
      )
    } catch {
      console.warn('Could not save placement preparation data.')
    }
  }, [subjects, companies, scores, loaded])

  // Overall learning statistics.
  const totalTopics = subjects.reduce(
    (sum, subject) => sum + subject.topics.length,
    0
  )

  const completedTopics = subjects.reduce(
    (sum, subject) => sum + countCompleted(subject.topics),
    0
  )

  const progress = totalTopics
    ? Math.round((completedTopics / totalTopics) * 100)
    : 0

  const totalCompanyTopics = companies.reduce(
    (sum, company) => sum + company.topics.length,
    0
  )

  const completedCompanyTopics = companies.reduce(
    (sum, company) => sum + countCompleted(company.topics),
    0
  )

  const companyProgress = totalCompanyTopics
    ? Math.round((completedCompanyTopics / totalCompanyTopics) * 100)
    : 0

  const average = scores.length
    ? Math.round(
        scores.reduce(
          (sum, item) => sum + item.score / item.total * 100,
          0
        ) / scores.length
      )
    : 0

  // Toggle learning topic.
  function toggleTopic(
    groupIndex: number,
    topicIndex: number,
    isCompany = false
  ) {
    const update = (current: TopicGroup[]) =>
      current.map((group, index) => {
        if (index !== groupIndex) return group

        return {
          ...group,
          topics: group.topics.map((topic, itemIndex) => {
            if (itemIndex !== topicIndex) return topic

            return topic.startsWith('✓ ')
              ? topic.slice(2)
              : '✓ ' + topic
          }),
        }
      })

    if (isCompany) {
      setCompanies(update)
    } else {
      setSubjects(update)
    }
  }

  // Save mock test score.
  function addScore(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const obtained = Number(score)
    const maximum = Number(total)

    if (
      !testName.trim() ||
      !Number.isFinite(obtained) ||
      !Number.isFinite(maximum) ||
      maximum <= 0 ||
      obtained < 0 ||
      obtained > maximum
    ) {
      return
    }

    setScores(current => [
      {
        id: Date.now(),
        test: testName.trim(),
        score: obtained,
        total: maximum,
      },
      ...current,
    ])

    setTestName('')
    setScore('')
  }

  // Identify subjects needing more preparation.
  const weakSubjects = subjects
    .map(subject => ({
      name: subject.name,
      remaining: subject.topics.filter(
        topic => !topic.startsWith('✓ ')
      ).length,
      total: subject.topics.length,
    }))
    .filter(subject => subject.remaining > 0)
    .sort(
      (a, b) =>
        b.remaining / b.total - a.remaining / a.total
    )
    .slice(0, 3)

  return (
    <LearningShell
      title="Placement Prep"
      subtitle="Your personal workspace for technical interviews, aptitude and placement readiness."
      icon={Target}
      back={false}
    >
      {/* Main statistics */}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: 'Overall progress',
            value: `${progress}%`,
            icon: Target,
          },
          {
            label: 'Topics completed',
            value: `${completedTopics}/${totalTopics}`,
            icon: CheckCircle2,
          },
          {
            label: 'Mock tests',
            value: String(scores.length),
            icon: Trophy,
          },
          {
            label: 'Average mock score',
            value: `${average}%`,
            icon: Brain,
          },
        ].map(item => (
          <div
            key={item.label}
            className="rounded-xl border border-border bg-card p-5"
          >
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              {item.label}
              <item.icon size={18} />
            </div>

            <div className="mt-3 text-3xl font-semibold">
              {item.value}
            </div>
          </div>
        ))}
      </div>

      {/* Overall progress */}

      <section className="mt-8 rounded-xl border border-border bg-card p-5">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-semibold">Preparation progress</h2>

          <span className="text-sm text-muted-foreground">
            {completedTopics} of {totalTopics} topics
          </span>
        </div>

        <div className="mt-4 h-3 overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-primary transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      </section>

      {/* Company-wise preparation */}

      <section className="mt-8">
        <div className="mb-4 flex items-center gap-2">
          <Briefcase size={21} />
          <h2 className="text-lg font-semibold">
            Company-wise Preparation
          </h2>
        </div>

        <div className="mb-4 rounded-xl border border-border bg-card p-5">
          <div className="flex justify-between gap-3">
            <h3 className="font-semibold">
              Overall Company Preparation
            </h3>

            <span className="text-sm text-muted-foreground">
              {completedCompanyTopics}/{totalCompanyTopics}
            </span>
          </div>

          <div className="mt-3 h-3 overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-primary transition-all"
              style={{ width: `${companyProgress}%` }}
            />
          </div>

          <p className="mt-2 text-sm text-muted-foreground">
            {companyProgress}% of company preparation topics completed.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {companies.map((company, companyIndex) => {
            const done = countCompleted(company.topics)
            const percentage = getProgress(company.topics)

            return (
              <div
                key={company.name}
                className="rounded-xl border border-border bg-card p-5"
              >
                <div className="mb-3 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Building2 size={19} />
                    <h3 className="font-semibold">
                      {company.name}
                    </h3>
                  </div>

                  <span className="text-xs text-muted-foreground">
                    {done}/{company.topics.length} completed
                  </span>
                </div>

                <div className="mb-4 h-2 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-primary transition-all"
                    style={{ width: `${percentage}%` }}
                  />
                </div>

                <div className="grid gap-2 sm:grid-cols-2">
                  {company.topics.map((topic, topicIndex) => {
                    const complete = topic.startsWith('✓ ')

                    return (
                      <button
                        key={topicIndex}
                        type="button"
                        onClick={() =>
                          toggleTopic(companyIndex, topicIndex, true)
                        }
                        aria-pressed={complete}
                        className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-left text-sm transition-colors ${
                          complete
                            ? 'border-primary/40 bg-primary/5 text-muted-foreground'
                            : 'border-border hover:bg-muted/60'
                        }`}
                      >
                        <CheckCircle2
                          size={15}
                          className={
                            complete
                              ? 'text-primary'
                              : 'text-muted-foreground/50'
                          }
                        />

                        <span>
                          {complete ? topic.slice(2) : topic}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* General learning trackers */}

      <section className="mt-8">
        <div className="mb-4 flex items-center gap-2">
          <BookOpen size={20} />
          <h2 className="text-lg font-semibold">
            Your Learning Trackers
          </h2>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {subjects.map((subject, subjectIndex) => {
            const done = countCompleted(subject.topics)

            return (
              <div
                key={subject.name}
                className="rounded-xl border border-border bg-card p-5"
              >
                <div className="mb-3 flex items-center justify-between gap-2">
                  <h3 className="font-semibold">
                    {subject.name}
                  </h3>

                  <span className="text-xs text-muted-foreground">
                    {done}/{subject.topics.length} completed
                  </span>
                </div>

                <div className="mb-4 h-2 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-primary"
                    style={{
                      width: `${getProgress(subject.topics)}%`,
                    }}
                  />
                </div>

                <div className="grid gap-2 sm:grid-cols-2">
                  {subject.topics.map((topic, topicIndex) => {
                    const complete = topic.startsWith('✓ ')

                    return (
                      <button
                        key={topicIndex}
                        type="button"
                        onClick={() =>
                          toggleTopic(subjectIndex, topicIndex)
                        }
                        aria-pressed={complete}
                        className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-left text-sm transition-colors ${
                          complete
                            ? 'border-primary/40 bg-primary/5 text-muted-foreground'
                            : 'border-border hover:bg-muted/60'
                        }`}
                      >
                        <CheckCircle2
                          size={15}
                          className={
                            complete
                              ? 'text-primary'
                              : 'text-muted-foreground/50'
                          }
                        />

                        <span>
                          {complete ? topic.slice(2) : topic}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Mock tests and recommendations */}

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="rounded-xl border border-border bg-card p-5">
          <div className="mb-4 flex items-center gap-2">
            <Trophy size={19} />
            <h2 className="font-semibold">
              Record a Mock Test
            </h2>
          </div>

          <form onSubmit={addScore} className="grid gap-3">
            <input
              required
              value={testName}
              onChange={event => setTestName(event.target.value)}
              placeholder="Test name (e.g. HCL Aptitude Mock 1)"
              className="h-10 rounded-lg border border-border bg-transparent px-3 text-sm outline-none focus:border-ring"
            />

            <div className="grid grid-cols-2 gap-3">
              <input
                required
                type="number"
                min="0"
                value={score}
                onChange={event => setScore(event.target.value)}
                placeholder="Your score"
                className="h-10 min-w-0 rounded-lg border border-border bg-transparent px-3 text-sm outline-none focus:border-ring"
              />

              <input
                required
                type="number"
                min="1"
                value={total}
                onChange={event => setTotal(event.target.value)}
                placeholder="Maximum score"
                className="h-10 min-w-0 rounded-lg border border-border bg-transparent px-3 text-sm outline-none focus:border-ring"
              />
            </div>

            <button
              type="submit"
              className="h-10 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground hover:opacity-90"
            >
              Save Test Score
            </button>
          </form>

          <div className="mt-5 space-y-3">
            {scores.length === 0 && (
              <p className="text-sm text-muted-foreground">
                Your mock test results will appear here.
              </p>
            )}

            {scores.map(item => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 border-b border-border pb-2 text-sm"
              >
                <span>{item.test}</span>

                <span className="font-semibold">
                  {item.score}/{item.total} (
                  {Math.round(item.score / item.total * 100)}%)
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-xl border border-border bg-card p-5">
          <div className="mb-4 flex items-center gap-2">
            <Brain size={19} />
            <h2 className="font-semibold">
              Recommended Focus Areas
            </h2>
          </div>

          <p className="mb-4 text-sm text-muted-foreground">
            Based on your incomplete topics, start with these areas.
          </p>

          <div className="space-y-3">
            {weakSubjects.map(subject => (
              <div
                key={subject.name}
                className="rounded-lg bg-muted/50 p-3"
              >
                <div className="flex justify-between gap-2 text-sm">
                  <span className="font-medium">
                    {subject.name}
                  </span>

                  <span className="text-muted-foreground">
                    {subject.remaining} remaining
                  </span>
                </div>

                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-primary"
                    style={{
                      width: `${
                        ((subject.total - subject.remaining) /
                          subject.total) *
                        100
                      }%`,
                    }}
                  />
                </div>
              </div>
            ))}

            {weakSubjects.length === 0 && (
              <p className="text-sm text-muted-foreground">
                All topics completed. Great work!
              </p>
            )}
          </div>
        </section>
      </div>
    </LearningShell>
  )
}

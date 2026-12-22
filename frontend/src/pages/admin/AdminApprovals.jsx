import { useState } from 'react'
import TradeIconTile from '../../components/ui/TradeIconTile'
import { useAdmin } from '../../context/AdminContext'

const DOCUMENTS = [
  { key: 'identity', label: 'Identity document' },
  { key: 'certificate', label: 'Trade certificate' },
  { key: 'address', label: 'Address proof' },
]

export default function AdminApprovals() {
  const { approvals, approveProvider, rejectProvider } = useAdmin()
  const [checked, setChecked] = useState(() =>
    Object.fromEntries(
      approvals.map((item) => [item.id, { identity: false, certificate: false, address: false }])
    )
  )

  const toggleDoc = (approvalId, docKey) => {
    setChecked((prev) => ({
      ...prev,
      [approvalId]: {
        ...(prev[approvalId] || { identity: false, certificate: false, address: false }),
        [docKey]: !prev[approvalId]?.[docKey],
      },
    }))
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">
          Provider approvals
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Confirm each document before approving.
        </p>
      </div>

      {approvals.length === 0 ? (
        <div className="rounded-3xl border border-slate-200/80 bg-white p-12 text-center shadow-xs">
          <p className="text-sm font-semibold text-navy-900">No pending provider approvals</p>
          <p className="mt-1 text-xs text-slate-500">
            New provider applications will appear here for document review.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {approvals.map((item) => {
            const docs = checked[item.id] || { identity: false, certificate: false, address: false }
            const allChecked = DOCUMENTS.every((doc) => docs[doc.key])

            return (
              <article
                key={item.id}
                className="flex flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-xs sm:flex-row"
              >
                <div className="h-44 w-full shrink-0 bg-slate-100 sm:h-auto sm:w-56">
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.name}
                      className={`h-full w-full object-cover ${item.imagePosition || 'object-center'}`}
                    />
                  ) : (
                    <TradeIconTile type={item.trade === 'Home cleaning' ? 'plumbing' : 'painting'} />
                  )}
                </div>

                <div className="flex min-w-0 flex-1 flex-col justify-center p-6">
                  <h2 className="text-lg font-bold text-navy-900">{item.name}</h2>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {item.trade}, {item.area}, {item.experience}
                  </p>
                  <p className="mt-2 text-sm text-slate-600">{item.bio}</p>

                  <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                    {DOCUMENTS.map((doc) => (
                      <label
                        key={doc.key}
                        className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-700"
                      >
                        <input
                          type="checkbox"
                          checked={docs[doc.key]}
                          onChange={() => toggleDoc(item.id, doc.key)}
                          className="h-4 w-4 cursor-pointer accent-brand-500"
                        />
                        {doc.label}
                      </label>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      disabled={!allChecked}
                      onClick={() => approveProvider(item.id)}
                      className={`rounded-full px-5 py-2 text-xs font-semibold transition ${
                        allChecked
                          ? 'btn-brand-glow cursor-pointer bg-brand-500 text-white hover:bg-brand-600'
                          : 'cursor-not-allowed bg-slate-200 text-slate-400'
                      }`}
                    >
                      Approve provider
                    </button>
                    <button
                      type="button"
                      onClick={() => rejectProvider(item.id)}
                      className="cursor-pointer rounded-full border border-rose-200 px-5 py-2 text-xs font-semibold text-rose-600 transition hover:bg-rose-50"
                    >
                      Reject
                    </button>
                    {!allChecked && (
                      <span className="text-xs text-slate-400">
                        Tick all three documents to approve.
                      </span>
                    )}
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      )}
    </div>
  )
}

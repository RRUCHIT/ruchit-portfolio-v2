import { useState } from 'react';
import { ChevronLeft, ChevronRight, Eye, EyeOff, GripVertical, Pencil, Search, Trash2 } from 'lucide-react';

export default function DataTable({
  items, columns, search, onSearchChange, page, totalPages, onPageChange,
  onEdit, onDelete, onToggleVisibility, onReorder, emptyText = 'No items found.',
}) {
  const [dragIdx, setDragIdx] = useState(null);

  const handleDrop = (dropIdx) => {
    if (dragIdx === null || dragIdx === dropIdx || !onReorder) return;
    const updated = [...items];
    const [moved] = updated.splice(dragIdx, 1);
    updated.splice(dropIdx, 0, moved);
    setDragIdx(null);
    onReorder(updated.map((i) => i._id));
  };

  return (
    <div className="bg-surface border border-border rounded-2xl shadow-soft overflow-hidden">
      <div className="p-4 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search..."
            className="w-full pl-9 pr-3 py-2 text-sm rounded-xl border border-border bg-bg focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>
        {onReorder && <p className="text-xs text-muted">Drag rows using the grip icon to reorder</p>}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b border-border text-muted text-xs uppercase tracking-wider">
            <tr>
              {onReorder && <th className="py-3 px-3 w-10" />}
              {columns.map((col) => <th key={col.key} className="py-3 px-4 font-semibold">{col.label}</th>)}
              <th className="py-3 px-4 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {items.length === 0 ? (
              <tr><td colSpan={columns.length + (onReorder ? 2 : 1)} className="py-10 text-center text-muted">{emptyText}</td></tr>
            ) : (
              items.map((item, idx) => (
                <tr
                  key={item._id}
                  draggable={Boolean(onReorder)}
                  onDragStart={() => setDragIdx(idx)}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={() => handleDrop(idx)}
                  className={`hover:bg-slate-50/80 transition-colors ${item.isVisible === false ? 'opacity-60' : ''}`}
                >
                  {onReorder && <td className="py-3 px-3 cursor-grab text-muted"><GripVertical className="w-4 h-4" /></td>}
                  {columns.map((col) => <td key={col.key} className="py-3 px-4 align-middle">{col.render ? col.render(item) : item[col.key]}</td>)}
                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-1.5">
                      {onToggleVisibility && (
                        <button type="button" onClick={() => onToggleVisibility(item._id)} className="p-1.5 rounded-lg hover:bg-slate-100 text-muted hover:text-text">
                          {item.isVisible ? <Eye className="w-4 h-4 text-success" /> : <EyeOff className="w-4 h-4" />}
                        </button>
                      )}
                      {onEdit && (
                        <button type="button" onClick={() => onEdit(item)} className="p-1.5 rounded-lg hover:bg-primary/5 text-primary">
                          <Pencil className="w-4 h-4" />
                        </button>
                      )}
                      {onDelete && (
                        <button type="button" onClick={() => onDelete(item._id)} className="p-1.5 rounded-lg hover:bg-red-50 text-error">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="px-4 py-3 border-t border-border flex items-center justify-between text-xs text-muted">
          <span>Page {page} of {totalPages}</span>
          <div className="flex items-center gap-2">
            <button type="button" disabled={page <= 1} onClick={() => onPageChange(page - 1)} className="p-1.5 rounded-lg border border-border disabled:opacity-40"><ChevronLeft className="w-4 h-4" /></button>
            <button type="button" disabled={page >= totalPages} onClick={() => onPageChange(page + 1)} className="p-1.5 rounded-lg border border-border disabled:opacity-40"><ChevronRight className="w-4 h-4" /></button>
          </div>
        </div>
      )}
    </div>
  );
}

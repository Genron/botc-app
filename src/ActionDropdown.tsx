import {useLayoutEffect, useRef, useState} from 'react';

interface ActionDropdownProps {
  label: string;
  groupLabel?: string;
  busy?: boolean;
  onOpen?: () => void;
  options: {id?: string; label: string; current?: boolean; run: () => void}[];
}

export function ActionDropdown({label, groupLabel = label, busy, onOpen, options}: ActionDropdownProps) {
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<'hover' | 'click' | null>(null);
  const open = mode !== null;

  useLayoutEffect(() => {
    const menu = panel.current;
    if (!menu) return;
    function align() {
      if (!menu) return;
      menu.style.right = '0';
      const left = menu.getBoundingClientRect().left;
      if (left < 12) menu.style.right = (left - 12) + 'px';
    }
    align();
    window.addEventListener('resize', align);
    return () => window.removeEventListener('resize', align);
  }, [open]);

  function close() {
    setMode(null);
    trigger.current?.focus();
  }

  return <div className="action-dropdown" onPointerEnter={event => {
    if (event.pointerType === 'mouse' && !busy && !open) {
      onOpen?.();
      setMode('hover');
    }
  }} onPointerLeave={event => {
    if (event.pointerType === 'mouse') setMode(null);
  }} onBlur={event => {
    if (!event.currentTarget.contains(event.relatedTarget)) setMode(null);
  }} onKeyDown={event => {
    if (open && event.key === 'Escape') close();
  }}>
    <button ref={trigger} disabled={busy} aria-expanded={open} onClick={() => {
      trigger.current?.focus();
      if (!open) onOpen?.();
      setMode(mode === 'click' ? null : 'click');
    }}><span className="action-label">{label}</span> <span aria-hidden="true">▾</span></button>
    {open && <div ref={panel} className="action-options" role="group" aria-label={groupLabel}>
      {options.map(option => <button key={option.id ?? option.label} aria-current={option.current}
        onMouseDown={event => event.preventDefault()} onClick={() => {
          close();
          option.run();
        }}>{option.label}</button>)}
    </div>}
  </div>;
}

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
    const anchor = trigger.current?.parentElement;
    if (!menu || !anchor) return;
    const align = () => {
      const {top, bottom, right} = anchor.getBoundingClientRect();
      const {clientWidth, clientHeight} = document.documentElement;
      const gutter = 12;
      const menuRight = Math.min(clientWidth - gutter, Math.max(right, gutter + menu.offsetWidth));
      const below = clientHeight - bottom - gutter;
      const above = top - gutter;
      const openAbove = menu.scrollHeight + 2 > below && above > below;

      menu.style.right = `${right - menuRight}px`;
      menu.style.top = openAbove ? 'auto' : '100%';
      menu.style.bottom = openAbove ? '100%' : 'auto';
      menu.style.maxHeight = `${Math.max(0, openAbove ? above : below)}px`;
    };
    align();
    window.addEventListener('resize', align);
    window.addEventListener('scroll', align, {passive: true});
    return () => {
      window.removeEventListener('resize', align);
      window.removeEventListener('scroll', align);
    };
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

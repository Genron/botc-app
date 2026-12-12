import {useRef, useState} from 'react';

interface ActionDropdownProps {
  label: string;
  busy: boolean;
  onOpen: () => void;
  options: {label: string; run: () => void}[];
}

export function ActionDropdown({label, busy, onOpen, options}: ActionDropdownProps) {
  const trigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  function close() {
    setOpen(false);
    trigger.current?.focus();
  }

  return <div className="action-dropdown" onBlur={event => {
    if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
  }} onKeyDown={event => {
    if (open && event.key === 'Escape') close();
  }}>
    <button ref={trigger} disabled={busy} aria-expanded={open} onClick={() => {
      trigger.current?.focus();
      if (!open) onOpen();
      setOpen(!open);
    }}>{label} <span aria-hidden="true">▾</span></button>
    {open && <div className="action-options" role="group" aria-label={label} onMouseDown={e => e.preventDefault()}>
      {options.map(option => <button key={option.label} onClick={() => {
        close();
        option.run();
      }}>{option.label}</button>)}
    </div>}
  </div>;
}

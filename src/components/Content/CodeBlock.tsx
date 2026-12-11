import { useEffect, useId, useState, type HTMLAttributes, type ReactNode } from 'react';
import { Check, Copy } from 'lucide-react';
import { cx } from '../../utils/cx';
import { useLabels } from '../../utils/locale';
import { ButtonIcon } from '../Button/Button';
import './CodeBlock.css';

export interface CodeBlockLabels {
  /** Name of the copy button. */
  copy: string;
  /** Name of the copy button right after copying. */
  copied: string;
  /** Read out after copying. */
  copiedMessage: string;
  /** Name of the code area when there is no label. */
  region: string;
}
export const DEFAULT_CODE_BLOCK_LABELS: CodeBlockLabels = { copy: 'Copy code', copied: 'Copied', copiedMessage: 'Code copied to the clipboard.', region: 'Code' };

export interface CodeBlockProps extends HTMLAttributes<HTMLDivElement> {
  code: string;
  /** Visible name above the code, for example "Install". Also the name of the code area. */
  label?: ReactNode;
  /** Show the copy button. Default true. */
  copyable?: boolean;
  labels?: Partial<CodeBlockLabels>;
}

/**
 * Code of one or more lines with a label and a copy button. The code scrolls sideways; it does not wrap.
 * Without a label the copy button sits in the top right corner of the code.
 */
export function CodeBlock({ code, label, copyable = true, labels, className, ...rest }: CodeBlockProps) {
  const l = useLabels('codeBlock', DEFAULT_CODE_BLOCK_LABELS, labels);
  const id = useId();
  const [copied, setCopied] = useState(false);
  useEffect(() => { if (!copied) return; const t = setTimeout(() => setCopied(false), 2000); return () => clearTimeout(t); }, [copied]);
  const copy = async () => {
    try { await navigator.clipboard.writeText(code); setCopied(true); } catch { setCopied(false); }
  };
  return (
    <div className={cx('rb-code-block', copyable && !label && 'rb-code-block--corner', className)} {...rest}>
      {(label || copyable) && (
        <div className="rb-code-block__header">
          {label && <span id={`${id}-l`} className="rb-code-block__label">{label}</span>}
          {copyable && <ButtonIcon className="rb-code-block__copy" hierarchy="tertiary" size="sm" icon={copied ? <Check /> : <Copy />} aria-label={copied ? l.copied : l.copy} onClick={copy} />}
        </div>
      )}
      <pre className="rb-code-block__pre" tabIndex={0} role="region" aria-labelledby={label ? `${id}-l` : undefined} aria-label={label ? undefined : l.region}><code>{code}</code></pre>
      <span className="rb-visually-hidden" role="status">{copied ? l.copiedMessage : ''}</span>
    </div>
  );
}

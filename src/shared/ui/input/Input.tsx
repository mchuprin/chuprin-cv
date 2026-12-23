'use client'
import { classNames } from '@_shared/lib/classNames'
import styles from './Input.module.scss'
import { useCustomCursor } from '@_shared/lib/hooks'
import { useTranslations } from 'next-intl'

interface InputProps {
    value: string
    onChange: (value: string) => void
    onKeyDown?: (event: React.KeyboardEvent<HTMLInputElement>) => void
    autoFocus?: boolean
    label?: string
    placeholder?: string
    className?: string
}

export const Input = ({
    value,
    onChange,
    onKeyDown,
    placeholder,
    className,
    autoFocus,
    label
}: InputProps) => {
    const t = useTranslations('input')
    const { inputRef, measureRef, caretRef, syncCursor } = useCustomCursor(value)

    return (
        <div className={classNames(styles.inputWrapper, {}, [className])}>
            <input
                ref={inputRef}
                autoFocus={autoFocus}
                aria-label={label || t('label')}
                placeholder={placeholder || t('placeholder')}
                value={value}
                onChange={(event) => onChange(event.target.value)}
                onSelect={syncCursor}
                onScroll={syncCursor}
                onFocus={syncCursor}
                className={styles.input}
                onKeyDown={onKeyDown}
            />
            <span aria-hidden="true" ref={measureRef} className={styles.measure} />
            <span aria-hidden="true" ref={caretRef} className={styles.caret} />
        </div>
    )
}

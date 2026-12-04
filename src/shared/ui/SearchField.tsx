'use client';

import { useId, useRef } from 'react';
import styled from 'styled-components';
import { CloseIcon, SearchIcon } from './icons';
import { VisuallyHidden } from './VisuallyHidden';

interface SearchFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  onClear: () => void;
  placeholder?: string;
  maxLength?: number;
}

export function SearchField({
  label,
  value,
  onChange,
  onClear,
  placeholder,
  maxLength,
}: SearchFieldProps) {
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);

  const handleClear = () => {
    onClear();
    // Keep the keyboard user in the field after the clear button disappears.
    inputRef.current?.focus();
  };

  return (
    <Field role="search">
      <VisuallyHidden as="label" htmlFor={id}>
        {label}
      </VisuallyHidden>
      <Icon>
        <SearchIcon />
      </Icon>
      <Input
        ref={inputRef}
        id={id}
        type="search"
        value={value}
        placeholder={placeholder}
        maxLength={maxLength}
        autoComplete="off"
        spellCheck={false}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === 'Escape' && value) {
            event.preventDefault();
            handleClear();
          }
        }}
      />
      {value ? (
        <ClearButton type="button" onClick={handleClear} aria-label="Clear search">
          <CloseIcon />
        </ClearButton>
      ) : null}
    </Field>
  );
}

const Field = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
`;

const Icon = styled.span`
  position: absolute;
  left: ${({ theme }) => theme.space.md};
  display: flex;
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: ${({ theme }) => theme.fontSizes.lg};
  pointer-events: none;
`;

const Input = styled.input`
  width: 100%;
  min-height: ${({ theme }) => theme.sizes.touchTarget};
  padding: 0 ${({ theme }) => theme.sizes.touchTarget};
  border: ${({ theme }) => theme.sizes.border} solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.pill};
  background: ${({ theme }) => theme.colors.surface};
  font-size: ${({ theme }) => theme.fontSizes.md};

  &::placeholder {
    color: ${({ theme }) => theme.colors.textMuted};
  }

  /* We render our own clear button. */
  &::-webkit-search-cancel-button {
    appearance: none;
  }

  &:focus-visible {
    outline-offset: 0;
    border-color: ${({ theme }) => theme.colors.focus};
  }
`;

const ClearButton = styled.button`
  position: absolute;
  right: ${({ theme }) => theme.space.xs};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: ${({ theme }) => theme.sizes.control};
  height: ${({ theme }) => theme.sizes.control};
  border: 0;
  border-radius: ${({ theme }) => theme.radii.round};
  background: transparent;
  color: ${({ theme }) => theme.colors.textMuted};
  cursor: pointer;

  &:hover {
    color: ${({ theme }) => theme.colors.text};
    background: ${({ theme }) => theme.colors.surfaceMuted};
  }
`;

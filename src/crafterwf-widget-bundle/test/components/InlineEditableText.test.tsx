import * as React from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { IntlProvider } from 'react-intl';
import { afterEach, describe, expect, it, vi } from 'vite-plus/test';

import InlineEditableText, { InlineEditableTextProps } from '../../src/components/InlineEditableText';

const LABEL = 'Package title';

/**
 * Renders the text with a save handler that completes at once.
 *
 * @param props props to override, `onSave` among them
 * @return the save handler and a key down listener on the surrounding element, which a dialog would close on
 */
function renderText(props: Partial<InlineEditableTextProps> = {}) {
  const onSave = vi.fn((_value: string, onComplete: () => void) => onComplete());
  const onOuterKeyDown = vi.fn();
  render(
    <IntlProvider locale="en">
      <div onKeyDown={onOuterKeyDown}>
        <InlineEditableText value="Spring campaign" onSave={onSave} label={LABEL} {...props} />
      </div>
    </IntlProvider>
  );
  return { onSave, onOuterKeyDown };
}

/**
 * Clicks the shown text to start editing.
 *
 * @return the input that replaces the text
 */
function startEditing() {
  fireEvent.click(screen.getByRole('button', { name: 'Spring campaign' }));
  return screen.getByRole('textbox', { name: LABEL }) as HTMLInputElement;
}

describe('InlineEditableText', () => {
  afterEach(cleanup);

  it('shows the value until clicked and then an input with it', () => {
    renderText();
    expect(screen.getByText('Spring campaign')).toBeTruthy();
    expect(screen.queryByRole('textbox')).toBeNull();

    expect(startEditing().value).toBe('Spring campaign');
  });

  it('starts editing with Enter or Space on the text', () => {
    renderText();
    fireEvent.keyDown(screen.getByRole('button', { name: 'Spring campaign' }), { key: 'Enter' });
    expect(screen.getByRole('textbox', { name: LABEL })).toBeTruthy();

    cleanup();
    renderText();
    fireEvent.keyDown(screen.getByRole('button', { name: 'Spring campaign' }), { key: ' ' });
    expect(screen.getByRole('textbox', { name: LABEL })).toBeTruthy();
  });

  it('saves the trimmed value with the save button and shows the text again', () => {
    const { onSave } = renderText();
    fireEvent.change(startEditing(), { target: { value: '  Summer campaign ' } });
    fireEvent.click(screen.getByRole('button', { name: 'Save' }));

    expect(onSave).toHaveBeenCalledTimes(1);
    expect(onSave.mock.calls[0][0]).toBe('Summer campaign');
    expect(screen.queryByRole('textbox')).toBeNull();
  });

  it('saves a single line with Enter', () => {
    const { onSave } = renderText();
    const input = startEditing();
    fireEvent.change(input, { target: { value: 'Summer campaign' } });
    fireEvent.keyDown(input, { key: 'Enter' });

    expect(onSave.mock.calls[0][0]).toBe('Summer campaign');
  });

  it('keeps editing until the save completes', () => {
    const onSave = vi.fn();
    renderText({ onSave });
    fireEvent.change(startEditing(), { target: { value: 'Summer campaign' } });
    fireEvent.click(screen.getByRole('button', { name: 'Save' }));

    const input = screen.getByRole('textbox', { name: LABEL }) as HTMLInputElement;
    expect(input.disabled).toBe(true);
  });

  it('drops the change with the cancel button without saving', () => {
    const { onSave } = renderText();
    fireEvent.change(startEditing(), { target: { value: 'Summer campaign' } });
    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }));

    expect(onSave).not.toHaveBeenCalled();
    expect(screen.getByText('Spring campaign')).toBeTruthy();
  });

  it('drops the change with Escape and keeps the key from the surrounding dialog', () => {
    const { onSave, onOuterKeyDown } = renderText({ multiline: true });
    const input = startEditing();
    fireEvent.change(input, { target: { value: 'Summer campaign' } });
    fireEvent.keyDown(input, { key: 'Escape' });

    expect(onSave).not.toHaveBeenCalled();
    expect(onOuterKeyDown).not.toHaveBeenCalled();
    expect(screen.getByText('Spring campaign')).toBeTruthy();
  });

  it('keeps the value when an empty title is confirmed', () => {
    const { onSave } = renderText();
    const input = startEditing();
    fireEvent.change(input, { target: { value: '   ' } });
    fireEvent.keyDown(input, { key: 'Enter' });

    expect(onSave).not.toHaveBeenCalled();
    expect(screen.getByText('Spring campaign')).toBeTruthy();
  });

  it('saves an empty value where it is allowed', () => {
    const { onSave } = renderText({ multiline: true, allowEmpty: true });
    fireEvent.change(startEditing(), { target: { value: '' } });
    fireEvent.click(screen.getByRole('button', { name: 'Save' }));

    expect(onSave.mock.calls[0][0]).toBe('');
  });

  it('does not save with Enter on several lines', () => {
    const { onSave } = renderText({ multiline: true });
    const input = startEditing();
    fireEvent.change(input, { target: { value: 'Summer campaign' } });
    fireEvent.keyDown(input, { key: 'Enter' });

    expect(onSave).not.toHaveBeenCalled();
    expect(screen.getByRole('textbox', { name: LABEL })).toBeTruthy();
  });

  it('is named by its visible text and described by its label', () => {
    renderText();
    const text = screen.getByRole('button', { name: 'Spring campaign' });
    expect(text.getAttribute('aria-describedby')).toBeTruthy();
    expect(document.getElementById(text.getAttribute('aria-describedby')!)?.textContent).toBe(LABEL);
  });

  it('shows the placeholder for an empty value', () => {
    renderText({ value: '', placeholder: 'Add a description…' });
    expect(screen.getByText('Add a description…')).toBeTruthy();
  });

  it('reports a changed value while editing and clean again after cancel', () => {
    const onDirtyChange = vi.fn();
    renderText({ onDirtyChange });
    const input = startEditing();
    expect(onDirtyChange).toHaveBeenLastCalledWith(false);

    fireEvent.change(input, { target: { value: 'Summer campaign' } });
    expect(onDirtyChange).toHaveBeenLastCalledWith(true);

    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }));
    expect(onDirtyChange).toHaveBeenLastCalledWith(false);
  });

  it('reports an unchanged value as clean while editing', () => {
    const onDirtyChange = vi.fn();
    renderText({ onDirtyChange });
    fireEvent.change(startEditing(), { target: { value: ' Spring campaign ' } });
    expect(onDirtyChange).not.toHaveBeenCalledWith(true);
  });

  it('reports clean once unmounted while dirty', () => {
    const onDirtyChange = vi.fn();
    renderText({ onDirtyChange });
    fireEvent.change(startEditing(), { target: { value: 'Summer campaign' } });

    cleanup();
    expect(onDirtyChange).toHaveBeenLastCalledWith(false);
  });
});

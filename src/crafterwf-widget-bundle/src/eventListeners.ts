/**
 * Event listeners of a workflow, which put new or edited content into a package of the given step, and their
 * editor form.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
export interface WorkflowEventListener {
  id?: string;
  contentType: string;
  pathRegex: string;
  packageNamePrefix: string;
  stepId: string;
}

export type WorkflowEventListenerKind = 'create' | 'edit';

export function defaultEventListener(stepId = ''): WorkflowEventListener {
  return {
    contentType: '',
    pathRegex: '',
    packageNamePrefix: '',
    stepId
  };
}

export function newEventListenerClientKey(): string {
  return `listener-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export type EditorEventListener = WorkflowEventListener & { clientKey: string };

/**
 * Prepares stored listeners for the editor by giving each one a stable client key.
 *
 * @param listeners the stored listeners, `undefined` counts as none
 * @returns the listeners with their id as client key, or a key by position for listeners without id.
 */
export function mapDetailListeners(listeners: WorkflowEventListener[] | undefined): EditorEventListener[] {
  return (listeners ?? []).map((listener, index) => ({
    ...listener,
    clientKey: listener.id || `existing-listener-${index}`
  }));
}

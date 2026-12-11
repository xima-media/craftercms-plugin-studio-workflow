/**
 * Details of a package as the details dialog loads them: attachments, the content items and documents behind them, and
 * comments.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
import type { DetailedItem, SandboxItem } from '@craftercms/studio-ui/models/Item';
import { WorkflowComment } from '../api/workflowApi';

/** Item metadata from Studio `sandbox_items_by_path` (often cast as detailed). */
export type AttachedSandboxItem = SandboxItem | DetailedItem;

export interface CardDetailsRecord {
  attachedDocuments: Array<{
    id: string;
    name: string;
    url: string;
    path?: string;
    sandboxItem?: AttachedSandboxItem;
  }> | null;

  attachedContentItems: AttachedSandboxItem[] | null;

  attachments?: Array<{
    id: string;
    name?: string;
    url?: string;
    _type?: string;
  }> | null;

  comments?: WorkflowComment[] | null;
}

export default CardDetailsRecord;

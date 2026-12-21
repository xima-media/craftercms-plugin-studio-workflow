/**
 * A package as the board renders it on a card.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
import type { Person } from '../components/users/studioUserDisplay';

export interface CardRecord {
  id: string;
  name: string;
  url: string | null;
  cover: { color: string };
  desc: string;
  dueOn?: string;
  /** The creator, null when none is stored. */
  createdBy?: Person | null;
  badges: {
    attachments: number;
    comments?: number;
  };
  contentPaths?: string[];
  contentTypes?: string[];
}

export default CardRecord;

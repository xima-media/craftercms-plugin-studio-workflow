/**
 * A package as the board renders it on a card.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
export interface CardRecord {
  id: string;
  name: string;
  url: string | null;
  cover: { color: string };
  desc: string;
  dueOn?: string;
  createdByUsername?: string;
  badges: {
    attachments: number;
    comments?: number;
  };
  contentPaths?: string[];
  contentTypes?: string[];
}

export default CardRecord;

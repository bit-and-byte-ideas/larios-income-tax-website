export interface LegalSection {
  id: string;
  heading: string;
  paragraphs: string[];
  items?: string[];
  /** Paragraphs shown after the list. */
  closing?: string[];
}

/** The text of a legal page (privacy policy, terms and conditions) in one language. */
export interface LegalContent {
  intro: string[];
  sections: LegalSection[];
}

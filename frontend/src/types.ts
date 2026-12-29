export interface SectionData {
  name: string;
  content: string;
}

export interface ParseSectionsResponse {
  filename: string;
  extracted_text: string;
  character_count: number;
  sections: SectionData[];
}

export interface HealthStatus {
  status: string;
  version: string;
  environment: string;
}

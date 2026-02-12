export class Book {
   id: number;
   title: string;
   author: string;
   summary: string;
   cover_image: string;
   subjects: string;
   download_count: number;
   word_count: number;
   bookUrl?: number;
  public pos?: number;

  constructor(
    id: number,
    title: string,
    author: string,
    summary: string,
    cover_image: string,
    download_count: number,
    subjects: string,
    word_count: number,
  ) {
    this.id = id;
    this.title = title;
    this.author = author;
    this.summary = summary;
    this.cover_image = cover_image;
    this.download_count = download_count;
    this.subjects = subjects;
    this.word_count = word_count;
  }
}

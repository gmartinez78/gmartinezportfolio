import { ColoringBooksCaseStudy } from "@/components/coloring-books-case-study";
import { personalCaseMetadata, personalCases } from "@/lib/personal-cases";

export const metadata = personalCaseMetadata(personalCases.books);
export default function Page() { return <ColoringBooksCaseStudy />; }

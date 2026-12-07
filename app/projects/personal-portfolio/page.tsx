import { PersonalCaseStudy } from "@/components/personal-case-study";
import { personalCaseMetadata, personalCases } from "@/lib/personal-cases";
const study = personalCases.portfolio;
export const metadata = personalCaseMetadata(study);
export default function Page() { return <PersonalCaseStudy study={study} />; }

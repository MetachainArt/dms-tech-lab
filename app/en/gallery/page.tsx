import { headStartFinishEssayEn } from "@/lib/ideas-essay-headstart";
import { answerInQuestionEssayEn } from "@/lib/ideas-essay-question";
import { endingMemoryEssayEn } from "@/lib/ideas-essay-ending";
import { knowledgeCurseEssayEn } from "@/lib/ideas-essay-curse";
import { familiarMethodEssayEn } from "@/lib/ideas-essay-familiar";
import { timeAlreadySpentEssayEn } from "@/lib/ideas-essay-sunk";
import { hearingItAgainEssayEn } from "@/lib/ideas-essay-repeat";
import { makingItYourselfEssayEn } from "@/lib/ideas-essay-ikea";
import { howManyOptionsEssayEn } from "@/lib/ideas-essay-options";
import { tickingBoxEssayEn } from "@/lib/ideas-essay-checkbox";
import { afterAiWrongEssayEn } from "@/lib/ideas-essay-oneerror";
import { notesWriteEssayEn } from "@/lib/ideas-essay-notes";
import { notSureEssayEn } from "@/lib/ideas-essay-notsure";
import { foundHandedEssayEn } from "@/lib/ideas-essay-found";
import { timeSavedEssayEn } from "@/lib/ideas-essay-time";
import { withoutAiDayEssayEn } from "@/lib/ideas-essay-without-ai";
import { draftFirstEssayEn } from "@/lib/ideas-essay-draft";
import { approvalPromptsEssayEn } from "@/lib/ideas-essay-approval";
import { measureGoalEssayEn } from "@/lib/ideas-essay-measure";
import { explainFirstEssayEn } from "@/lib/ideas-essay-explain";
import { subtractEssayEn } from "@/lib/ideas-essay-subtract";
import { waitingAverageEssayEn } from "@/lib/ideas-essay-average";
import { undoBoundaryEssayEn } from "@/lib/ideas-essay-undo";
import Link from "next/link";
import FiberPageHeader from "@/components/brand/FiberPageHeader";
import brand from "@/components/brand/FiberPages.module.css";
import styles from "@/components/ideas/IdeasPage.module.css";
import EssayPiece from "@/components/ideas/EssayPiece";
import { watchingEssayEn } from "@/lib/ideas-essay-watching";
import { savedMemoryEssayEn } from "@/lib/ideas-essay-saved";
import { carefulPlanEssayEn } from "@/lib/ideas-essay-plan";
import { defaultSettingEssayEn } from "@/lib/ideas-essay-default";
import { generateMetadata as generateSeoMetadata } from "@/lib/metadata";

export const metadata = generateSeoMetadata({
  title: "Ideas — Reedo",
  description: "Essays on work, attention and the tools we think with. English editions of Reedo's Ideas.",
  path: "/en/gallery",
  locale: "en_US",
});

export default function EnglishIdeasPage() {
  return (
    <main className={`${brand.page} ${styles.gallery}`}>
      <FiberPageHeader
        eyebrow="Ideas / Reedo" lead="Images &" accent="words." variant="insights"
        title="Ideas"
        description="Notes and essays written alongside the work. Earlier pieces are still available in Korean, and new ones are being added in English."
        note={<><span>27 English editions</span><span>A space where images and words meet</span></>}
      >
        <Link href="/gallery">Earlier pieces in Korean ↗</Link>
      </FiberPageHeader>
      <div className={styles.essay}><EssayPiece essay={headStartFinishEssayEn} locale="en" /></div>
      <div className={styles.essay}><EssayPiece essay={answerInQuestionEssayEn} locale="en" /></div>
      <div className={styles.essay}><EssayPiece essay={endingMemoryEssayEn} locale="en" /></div>
      <div className={styles.essay}><EssayPiece essay={knowledgeCurseEssayEn} locale="en" /></div>
      <div className={styles.essay}><EssayPiece essay={familiarMethodEssayEn} locale="en" /></div>
      <div className={styles.essay}><EssayPiece essay={timeAlreadySpentEssayEn} locale="en" /></div>
      <div className={styles.essay}><EssayPiece essay={hearingItAgainEssayEn} locale="en" /></div>
      <div className={styles.essay}><EssayPiece essay={makingItYourselfEssayEn} locale="en" /></div>
      <div className={styles.essay}><EssayPiece essay={howManyOptionsEssayEn} locale="en" /></div>
      <div className={styles.essay}><EssayPiece essay={tickingBoxEssayEn} locale="en" /></div>
      <div className={styles.essay}><EssayPiece essay={afterAiWrongEssayEn} locale="en" /></div>
      <div className={styles.essay}><EssayPiece essay={notesWriteEssayEn} locale="en" /></div>
      <div className={styles.essay}><EssayPiece essay={notSureEssayEn} locale="en" /></div>
      <div className={styles.essay}><EssayPiece essay={foundHandedEssayEn} locale="en" /></div>
      <div className={styles.essay}><EssayPiece essay={timeSavedEssayEn} locale="en" /></div>
      <div className={styles.essay}><EssayPiece essay={withoutAiDayEssayEn} locale="en" /></div>
      <div className={styles.essay}><EssayPiece essay={draftFirstEssayEn} locale="en" /></div>
      <div className={styles.essay}><EssayPiece essay={approvalPromptsEssayEn} locale="en" /></div>
        <div className={styles.essay}><EssayPiece essay={measureGoalEssayEn} locale="en" /></div>
      <div className={styles.essay}><EssayPiece essay={explainFirstEssayEn} locale="en" /></div>
      <div className={styles.essay}><EssayPiece essay={subtractEssayEn} locale="en" /></div>
      <div className={styles.essay}><EssayPiece essay={waitingAverageEssayEn} locale="en" /></div>
      <div className={styles.essay}><EssayPiece essay={undoBoundaryEssayEn} locale="en" /></div>
      <div className={styles.essay}><EssayPiece essay={defaultSettingEssayEn} locale="en" /></div>
      <div className={styles.essay}><EssayPiece essay={carefulPlanEssayEn} locale="en" /></div>
      <div className={styles.essay}><EssayPiece essay={savedMemoryEssayEn} locale="en" /></div>
      <div className={styles.essay}><EssayPiece essay={watchingEssayEn} locale="en" /></div>
    </main>
  );
}
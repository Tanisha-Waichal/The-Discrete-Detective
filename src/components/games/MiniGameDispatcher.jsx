// src/components/games/MiniGameDispatcher.jsx
import HiddenObjectGame from "./HiddenObjectGame";
import MissingPatternGame from "./MissingPatternGame";
import ShadowMatchGame from "./ShadowMatchGame";
import ArrangeCluesGame from "./ArrangeCluesGame";
import FollowTrailGame from "./FollowTrailGame";
import UnlockSecretBoxGame from "./UnlockSecretBoxGame";
import JigsawPuzzleGame from "./JigsawPuzzleGame";
import ConnectDotsGame from "./ConnectDotsGame";
import MatchPairsGame from "./MatchPairsGame";

// Advanced Detective Games (Requirement 5)
import DossierExaminationGame from "./DossierExaminationGame";
import EvidenceAnalysisGame from "./EvidenceAnalysisGame";
import SuspectInterrogationGame from "./SuspectInterrogationGame";
import TimelineReconstructionGame from "./TimelineReconstructionGame";
import CipherDecodingGame from "./CipherDecodingGame";
import LogicalDeductionGame from "./LogicalDeductionGame";
import CrimeSceneInvestigationGame from "./CrimeSceneInvestigationGame";

export default function MiniGameDispatcher({ challenge, onSolve, isSolved, difficulty = "medium" }) {
  if (!challenge) return null;

  switch (challenge.type) {
    // Advanced Detective Investigation Games
    case "dossier-examination":
      return (
        <DossierExaminationGame
          challenge={challenge}
          onSolve={onSolve}
          isSolved={isSolved}
          difficulty={difficulty}
        />
      );

    case "evidence-analysis":
      return (
        <EvidenceAnalysisGame
          challenge={challenge}
          onSolve={onSolve}
          isSolved={isSolved}
          difficulty={difficulty}
        />
      );

    case "suspect-interrogation":
      return (
        <SuspectInterrogationGame
          challenge={challenge}
          onSolve={onSolve}
          isSolved={isSolved}
          difficulty={difficulty}
        />
      );

    case "timeline-reconstruction":
      return (
        <TimelineReconstructionGame
          challenge={challenge}
          onSolve={onSolve}
          isSolved={isSolved}
          difficulty={difficulty}
        />
      );

    case "cipher-decoding":
      return (
        <CipherDecodingGame
          challenge={challenge}
          onSolve={onSolve}
          isSolved={isSolved}
          difficulty={difficulty}
        />
      );

    case "logical-deduction":
      return (
        <LogicalDeductionGame
          challenge={challenge}
          onSolve={onSolve}
          isSolved={isSolved}
          difficulty={difficulty}
        />
      );

    case "crime-scene":
      return (
        <CrimeSceneInvestigationGame
          challenge={challenge}
          onSolve={onSolve}
          isSolved={isSolved}
          difficulty={difficulty}
        />
      );

    // Existing Casual & Visual Games (Preserved for compatibility)
    case "hidden-objects":
      return (
        <HiddenObjectGame
          challenge={challenge}
          onSolve={onSolve}
          isSolved={isSolved}
        />
      );

    case "missing-pattern":
      return (
        <MissingPatternGame
          challenge={challenge}
          onSolve={onSolve}
          isSolved={isSolved}
        />
      );

    case "shadow-match":
      return (
        <ShadowMatchGame
          challenge={challenge}
          onSolve={onSolve}
          isSolved={isSolved}
        />
      );

    case "arrange-clues":
      return (
        <ArrangeCluesGame
          challenge={challenge}
          onSolve={onSolve}
          isSolved={isSolved}
        />
      );

    case "follow-trail":
      return (
        <FollowTrailGame
          challenge={challenge}
          onSolve={onSolve}
          isSolved={isSolved}
        />
      );

    case "unlock-box":
      return (
        <UnlockSecretBoxGame
          challenge={challenge}
          onSolve={onSolve}
          isSolved={isSolved}
        />
      );

    case "jigsaw":
      return (
        <JigsawPuzzleGame
          challenge={challenge}
          onSolve={onSolve}
          isSolved={isSolved}
        />
      );

    case "connect-dots":
      return (
        <ConnectDotsGame
          challenge={challenge}
          onSolve={onSolve}
          isSolved={isSolved}
        />
      );

    case "match-pairs":
      return (
        <MatchPairsGame
          challenge={challenge}
          onSolve={onSolve}
          isSolved={isSolved}
        />
      );

    default:
      return (
        <EvidenceAnalysisGame
          challenge={challenge}
          onSolve={onSolve}
          isSolved={isSolved}
          difficulty={difficulty}
        />
      );
  }
}

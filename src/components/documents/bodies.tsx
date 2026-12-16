import type { DocumentRecord } from "@/lib/documents/registry";
import { CandysVisibilityProposal } from "./candys-visibility-proposal";
import { DeiGratiaFeeSchedule } from "./dei-gratia-fee-schedule";
import { DropynFeeSchedule } from "./dropyn-fee-schedule";
import { GreaterHeightsProposal } from "./greater-heights-proposal";
import { GsaAwardsProposal } from "./gsa-awards-proposal";
import { GsaContract } from "./gsa-contract";
import { GsaFeeBreakdown } from "./gsa-fee-breakdown";
import { HannaFirstVersion } from "./hanna-first-version";
import { NadkofContentPlan } from "./nadkof-content-plan";
import { ShammahSchoolMisProposal } from "./shammah-school-mis-proposal";
import { StellarEdgeSchoolProposal } from "./stellar-edge-school-proposal";
import { SwadKitchenBarProposal } from "./swad-kitchen-bar-proposal";
import { WundowCampaignProposal } from "./wundow-campaign-proposal";
import { ZenithFeeSchedule } from "./zenith-fee-schedule";
import { ZenithSchoolProposal } from "./zenith-school-proposal";

/**
 * Maps a Document ID to the locally-authored body that renders it. Authoring a new
 * document = add its body component here + a registry entry. Everything else (frame,
 * print, QR, verify) is shared.
 */
const BODIES: Record<string, (record: DocumentRecord) => React.ReactNode> = {
  "SAH-BD-20260630-BIL-DYN-52": (record) => <DropynFeeSchedule record={record} />,
  "SAH-BD-20260706-PRO-GHIS-53": (record) => <GreaterHeightsProposal record={record} />,
  "SAH-BD-20260706-PRO-ZEN-54": (record) => <ZenithSchoolProposal record={record} />,
  "SAH-BD-20260709-BIL-ZEN-55": (record) => <ZenithFeeSchedule record={record} />,
  "SAH-BD-20260714-BIL-DEIG-56": (record) => <DeiGratiaFeeSchedule record={record} />,
  "SAH-BD-20260826-PRO-SHM-57": (record) => <ShammahSchoolMisProposal record={record} />,
  "SAH-BD-20260901-PRO-STE-58": (record) => <StellarEdgeSchoolProposal record={record} />,
  "SAH-BD-20260902-PRO-SWAD-59": (record) => <SwadKitchenBarProposal record={record} />,
  "SAH-BD-20261004-PRO-WUNDOW-60": (record) => <WundowCampaignProposal record={record} />,
  "SAH-BD-20261008-PRO-NADKOF-61": (record) => <NadkofContentPlan record={record} />,
  "SAH-BD-20261022-PRO-GSA-62": (record) => <GsaAwardsProposal record={record} />,
  "SAH-BD-20261101-BIL-GSA-63": (record) => <GsaFeeBreakdown record={record} />,
  "SAH-BD-20261105-CON-GSA-64": (record) => <GsaContract record={record} />,
  "SAH-BD-20261109-PRO-HANNA-65": (record) => <HannaFirstVersion record={record} />,
  "SAH-BD-20261216-PRO-CANDYS-66": (record) => <CandysVisibilityProposal record={record} />,
};

export function hasDocumentBody(id: string): boolean {
  return id in BODIES;
}

export function renderDocumentBody(record: DocumentRecord): React.ReactNode {
  const body = BODIES[record.id];
  return body ? body(record) : null;
}

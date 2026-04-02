import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { PhoneStatus, type Report } from "../backend";
import { useActor } from "./useActor";

export function useSearchByIMEI(imei: string, enabled: boolean) {
  const { actor, isFetching } = useActor();
  return useQuery<Report | null>({
    queryKey: ["search", imei],
    queryFn: async () => {
      if (!actor) return null;
      try {
        const result = await actor.searchByIMEI(imei);
        return result;
      } catch {
        return null;
      }
    },
    enabled: !!actor && !isFetching && enabled && imei.length === 15,
    retry: false,
  });
}

export function useGetAllReports() {
  const { actor, isFetching } = useActor();
  return useQuery<Report[]>({
    queryKey: ["reports"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllReports();
    },
    enabled: !!actor && !isFetching,
  });
}

export interface ReportPhoneParams {
  imei: string;
  brand: string;
  contactName: string;
  contactEmail: string;
  details: string;
  status: PhoneStatus;
}

export function useReportPhone() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: ReportPhoneParams) => {
      if (!actor) throw new Error("Backend not available");
      await actor.reportPhone(
        params.imei,
        params.brand,
        params.contactName,
        params.contactEmail,
        params.details,
        params.status,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["reports"] });
    },
  });
}

export { PhoneStatus };

export function formatDate(dateReported: bigint): string {
  return new Date(Number(dateReported) / 1_000_000).toLocaleDateString(
    "en-US",
    {
      year: "numeric",
      month: "long",
      day: "numeric",
    },
  );
}

export function getStatusLabel(status: PhoneStatus): string {
  switch (status) {
    case PhoneStatus.lost:
      return "LOST";
    case PhoneStatus.stolen:
      return "STOLEN";
    case PhoneStatus.found:
      return "FOUND";
    case PhoneStatus.recovered:
      return "RECOVERED";
    default:
      return "UNKNOWN";
  }
}

export function getStatusClass(status: PhoneStatus): string {
  switch (status) {
    case PhoneStatus.lost:
      return "status-pill-offline";
    case PhoneStatus.stolen:
      return "status-pill-stolen";
    case PhoneStatus.found:
      return "status-pill-online";
    case PhoneStatus.recovered:
      return "status-pill-recovered";
    default:
      return "";
  }
}

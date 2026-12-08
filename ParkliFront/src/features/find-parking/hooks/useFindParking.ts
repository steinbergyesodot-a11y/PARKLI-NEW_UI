import { useState, useEffect } from "react";
import { findParkingService } from "../services/findParking";
import type { IGame, LargestFittingVehicle } from "../components/DrivewayCard";


export interface Driveway {
  _id: string;
  address: string;
  publicDisplay: string;
  walk: number;
  name: string;
  stadium: string;
  games : IGame[]
  price: number;
  largestFittingVehicle?: LargestFittingVehicle;
  images: string[];
  rules: string[];
  PostedAt: string;
  latitude: number;
  longitude: number;
}
async function getAllDriveways(setDriveways: (driveways: Driveway[]) => void) {
    try {
        const response = await findParkingService.getAllDriveways();
        const drivewayArray = response?.data ? response.data : Array.isArray(response) ? response : [];
        setDriveways(drivewayArray);
    } catch (error: unknown) {
        console.error("Error fetching driveways:", error);
    }
}

async function getDrivewayById(
    setDriveway: (driveway: Driveway) => void,
    id: string,
): Promise<Driveway> {
    const response = await findParkingService.getDrivewayById(id);
    const selectedDriveway: Driveway = response?.data ?? response;
    setDriveway(selectedDriveway);
    return selectedDriveway;
}

export function useGetAllDriveways() {
    const [driveways, setDriveways] = useState<Driveway[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        void getAllDriveways(setDriveways).finally(() => setIsLoading(false));
    }, []);

    return { driveways, isLoading, getAllDriveways: getAllDriveways.bind(null, setDriveways) };
}

export function useGetDrivewayById(id?: string) {
    const [driveway, setDriveway] = useState<Driveway | null>(null);
    const [settledId, setSettledId] = useState<string | undefined>(undefined);
    const isLoading = Boolean(id) && settledId !== id;

    useEffect(() => {
        if (!id) return;

        let active = true;
        void getDrivewayById((selectedDriveway) => {
            if (active) setDriveway(selectedDriveway);
        }, id).catch((error: unknown) => {
            if (active) console.error("Error fetching driveway:", error);
        }).finally(() => {
            if (active) setSettledId(id);
        });

        return () => {
            active = false;
        };
    }, [id]);

    return { driveway, isLoading, getDrivewayById: getDrivewayById.bind(null, setDriveway) };
}
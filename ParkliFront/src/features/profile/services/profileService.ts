import { profileApi } from "../api/profileApi";

export class ProfileService {

  async getAllBookinsByRenterId(id:string) {
    const response  = await profileApi.getAllBookingsByRenterId(id);
    return response.data
  }

  async getAllBookinsByOwnerId(id:string) {
    const response  = await profileApi.getAllBookingsByOwnerId(id);
    return response.data
  }

  async blockGame(drivewayId:string, gameDate:string) {
    const response  = await profileApi.blockGame(drivewayId,gameDate);
    return response.data
  }

  async updateProfile(
    userId: string,
    profile: Partial<{ firstName: string; lastName: string; email: string }>
  ) {
    const response = await profileApi.updateProfile(userId, profile);
    return response.data;
  }
}

export const profileService = new ProfileService();
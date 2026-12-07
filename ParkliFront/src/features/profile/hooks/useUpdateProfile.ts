import { useAuth, type User } from "../../../context/AuthContext";
import { profileService } from "../services/profileService";

export type ProfileUpdate = Partial<Pick<User, "firstName" | "lastName" | "email">>;

export function useUpdateProfile() {
  const { user, token, setSession } = useAuth();

  async function updateProfile(profile: ProfileUpdate) {
    if (!user) {
      throw new Error("You must be signed in to update your profile.");
    }

    const response = await profileService.updateProfile(user._id, profile);
    if (token) {
      setSession({ ...user, ...profile }, token);
    }
    return response;
  }

  return { updateProfile };
}
import { useState, type FormEvent } from "react"
import { FiArrowLeft, FiCamera } from "react-icons/fi"
import { useNavigate } from "react-router"
import Button from "../../../components/primitives/Button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../../components/primitives/Card"
import { Input } from "../../../components/primitives/Input"
import { LoadingIndicator } from "../../../components/primitives/LoadingIndicator"
import { Modal } from "../../../components/primitives/Modal"
import { useAuth } from "../../../context/AuthContext"
import { useToast } from "../../../context/ToastContext"
import { ROUTE_REGISTRY } from "../../../routing/registry"
import { useUpdateProfile, type ProfileUpdate } from "../hooks/useUpdateProfile"

export function EditProfile() {
    const { user } = useAuth()
    const { updateProfile } = useUpdateProfile()
    const { showToast } = useToast()
    const navigate = useNavigate()
    const [firstName, setFirstName] = useState(user?.firstName ?? "")
    const [lastName, setLastName] = useState(user?.lastName ?? "")
    const [email, setEmail] = useState(user?.email ?? "")
    const [saving, setSaving] = useState(false)
    const [pendingChanges, setPendingChanges] = useState<ProfileUpdate | null>(null)
    const initials =
        ((user?.firstName?.[0] ?? "") + (user?.lastName?.[0] ?? "")).toUpperCase() ||
        (user?.email?.[0] ?? "?").toUpperCase()

    function handleSave(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()

        const changes: {
            firstName?: string
            lastName?: string
            email?: string
        } = {}
        if (firstName !== (user?.firstName ?? "")) changes.firstName = firstName
        if (lastName !== (user?.lastName ?? "")) changes.lastName = lastName
        if (email !== (user?.email ?? "")) changes.email = email

        if (Object.keys(changes).length === 0) {
            showToast("There are no profile changes to save.", "info")
            setSaving(false)
            return
        }

        setPendingChanges(changes)
    }

    async function confirmSave() {
        if (!pendingChanges) return
        setSaving(true)

        try {
            await updateProfile(pendingChanges)
            setPendingChanges(null)
            showToast("Your profile has been updated.", "success")
            navigate(ROUTE_REGISTRY.PROFILE.path)
        } catch (error: unknown) {
            showToast(
                error instanceof Error ? error.message : "Unable to update your profile. Please try again.",
                "error",
            )
        } finally {
            setSaving(false)
        }
    }

    return (
        <main className="mx-auto w-full max-w-4xl px-4 py-8 md:py-12">
            <Button
                to={ROUTE_REGISTRY.PROFILE.path}
                variant="ghost"
                className="inline-flex items-center gap-2 text-sm font-medium text-text-muted transition hover:text-text-main"
            >
                <FiArrowLeft aria-hidden="true" className="h-4 w-4" />
                Back to profile
            </Button>

            <header className="mt-6">
                <h1 className="text-3xl font-semibold text-text-main md:text-4xl">Edit profile info</h1>
                <p className="mt-2 text-text-muted">Keep your personal details up to date.</p>
            </header>

            <Card className="!mt-8 !h-auto rounded-2xl p-5 shadow-sm sm:p-8">
                <CardContent className="!p-0">
                    <form onSubmit={handleSave}>
                    <div className="flex flex-col gap-5 border-b border-border-subtle pb-7 sm:flex-row sm:items-center">
                        <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-brand-50 text-2xl font-semibold text-brand-500">
                            {initials}
                        </div>
                        <div>
                            <h2 className="text-lg font-semibold text-text-main">Profile photo</h2>
                            <p className="mt-1 text-sm text-text-muted">Add a photo so people can recognize you.</p>
                            <Button
                                type="button"
                                className="mt-3 inline-flex items-center gap-2 rounded-lg border border-border-subtle bg-surface-base px-3 py-2 text-sm font-medium text-text-main transition hover:bg-surface-subtle"
                            >
                                <FiCamera aria-hidden="true" className="h-4 w-4" />
                                Change photo
                            </Button>
                        </div>
                    </div>

                    <div className="pt-7">
                        <CardHeader className="!space-y-1 !p-0">
                            <CardTitle className="!text-lg !font-semibold !leading-normal">Personal information</CardTitle>
                            <CardDescription>Your name and contact details.</CardDescription>
                        </CardHeader>

                        <div className="mt-6 grid gap-5 sm:grid-cols-2">
                            <Input
                                type="text"
                                label="First name"
                                autoComplete="given-name"
                                value={firstName}
                                onChange={(event) => setFirstName(event.target.value)}
                                className="!h-12 !rounded-xl !px-4"
                                placeholder="Enter your first name"
                            />
                            <Input
                                type="text"
                                label="Last name"
                                autoComplete="family-name"
                                value={lastName}
                                onChange={(event) => setLastName(event.target.value)}
                                className="!h-12 !rounded-xl !px-4"
                                placeholder="Enter your last name"
                            />
                            <Input
                                type="email"
                                label="Email address"
                                autoComplete="email"
                                value={email}
                                onChange={(event) => setEmail(event.target.value)}
                                className="!h-12 !rounded-xl !px-4"
                                containerClassName="sm:col-span-2"
                                placeholder="you@example.com"
                            />
                            <Input
                                type="tel"
                                label="Phone number"
                                autoComplete="tel"
                                className="!h-12 !rounded-xl !px-4"
                                containerClassName="sm:col-span-2"
                                placeholder="Add a phone number"
                            />
                        </div>
                    </div>

                    <div className="mt-8 flex flex-col-reverse gap-3 border-t border-border-subtle pt-6 sm:flex-row sm:justify-end">
                        <Button
                            to={ROUTE_REGISTRY.PROFILE.path}
                            variant="ghost"
                            className="inline-flex items-center justify-center rounded-xl border border-border-subtle bg-surface-base px-5 py-3 text-sm font-medium text-text-main transition hover:bg-surface-subtle"
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            disabled={saving}
                            className="inline-flex items-center justify-center rounded-xl bg-brand-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-600"
                        >
                            {saving ? <LoadingIndicator variant="inline" message="Saving…" /> : "Save changes"}
                        </Button>
                    </div>
                    </form>
                </CardContent>
            </Card>
            <Modal
                open={pendingChanges !== null}
                onClose={() => {
                    if (!saving) setPendingChanges(null)
                }}
                title="Confirm profile changes"
            >
                <p className="text-sm text-text-muted">
                    Are you sure you want to save these changes to your profile?
                </p>
                <div className="flex justify-end gap-3">
                    <Button
                        type="button"
                        disabled={saving}
                        onClick={() => setPendingChanges(null)}
                        className="rounded-xl border border-border-subtle bg-surface-base px-4 py-2 text-sm font-medium text-text-main hover:bg-surface-subtle"
                    >
                        Cancel
                    </Button>
                    <Button
                        type="button"
                        disabled={saving}
                        onClick={confirmSave}
                        className="rounded-xl bg-brand-500 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-600 disabled:opacity-60"
                    >
                        {saving ? <LoadingIndicator variant="inline" message="Saving…" /> : "Confirm changes"}
                    </Button>
                </div>
            </Modal>
        </main>
    )
}

export default EditProfile
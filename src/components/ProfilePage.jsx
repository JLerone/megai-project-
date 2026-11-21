
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "../lib/auth-client";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function ProfilePage() {
  const router = useRouter();

  const {
    data: session,
    isPending,
    refetch,
  } = authClient.useSession();

  const user = session?.user;

  // Personal information
  const [name, setName] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");

  // Residential address
  const [addressLine1, setAddressLine1] = useState("");
  const [addressLine2, setAddressLine2] = useState("");
  const [city, setCity] = useState("");
  const [county, setCounty] = useState("");
  const [country, setCountry] = useState("");
  const [postcode, setPostcode] = useState("");

  // Email
  const [newEmail, setNewEmail] = useState("");

  // Status
  const [saving, setSaving] = useState(false);
  const [changingEmail, setChangingEmail] = useState(false);
  const [message, setMessage] = useState("");
  const [emailMessage, setEmailMessage] = useState("");
  const [error, setError] = useState("");

  // Load profile information
  useEffect(() => {
    if (!user) return;

    setName(user.name || "");
    setDateOfBirth(user.dateOfBirth || "");
    setAddressLine1(user.addressLine1 || "");
    setAddressLine2(user.addressLine2 || "");
    setCity(user.city || "");
    setCounty(user.county || "");
    setCountry(user.country || "");
    setPostcode(user.postcode || "");

  }, [
    user?.id,
    user?.name,
    user?.dateOfBirth,
    user?.addressLine1,
    user?.addressLine2,
    user?.city,
    user?.county,
    user?.country,
    user?.postcode,
  ]);

  // Save personal information
  async function handleSave(event) {
    event.preventDefault();

    if (!user || saving) return;

    setError("");
    setMessage("");

    const cleanName = name.trim();

    if (!cleanName || cleanName.length > 100) {
      setError("Please enter a valid full name.");
      return;
    }

    const addressFields = {
      addressLine1: addressLine1.trim(),
      addressLine2: addressLine2.trim(),
      city: city.trim(),
      county: county.trim(),
      country: country.trim(),
      postcode: postcode.trim(),
    };

    if (
      Object.values(addressFields).some(
        (value) => value.length > 200
      )
    ) {
      setError("An address field is too long.");
      return;
    }

    // Validate date of birth
    if (dateOfBirth) {
      const selectedDate = new Date(
        dateOfBirth + "T12:00:00Z"
      );

      if (
        !Number.isFinite(selectedDate.getTime()) ||
        selectedDate.toISOString().slice(0, 10) !==
          dateOfBirth ||
        selectedDate > new Date()
      ) {
        setError("Please enter a valid date of birth.");
        return;
      }
    }

    setSaving(true);

    try {
      console.log("Profile fields:", Object.keys(addressFields));
      const result = await authClient.updateUser({
        name: cleanName,
        dateOfBirth,
        ...addressFields,
      });

      if (result.error) {
        setError(
          result.error.message ||
            "Unable to update your profile."
        );
        return;
      }

      await refetch();
      router.refresh();

      setMessage(
        "Your profile has been updated successfully."
      );

    } catch {
      setError(
        "Something went wrong. Please try again."
      );
    } finally {
      setSaving(false);
    }
  }

  // Change email address
  async function handleChangeEmail(event) {
    event.preventDefault();

    if (!user || changingEmail) return;

    setError("");
    setEmailMessage("");

    const cleanEmail = newEmail.trim().toLowerCase();

    if (!emailRegex.test(cleanEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (cleanEmail === user.email.toLowerCase()) {
      setError(
        "This is already your current email address."
      );
      return;
    }

    setChangingEmail(true);

    try {
      const result = await authClient.changeEmail({
        newEmail: cleanEmail,
        callbackURL: "/profile",
      });

      if (result.error) {
        setError(
          result.error.message ||
            "Unable to change your email."
        );
        return;
      }

      setEmailMessage(
        "Your email change has been requested. " +
        "Check your inbox for confirmation instructions."
      );

      setNewEmail("");

    } catch {
      setError("Could not request an email change.");
    } finally {
      setChangingEmail(false);
    }
  }

  // Loading screen
  if (isPending) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F7F9FC]">
        <p className="text-slate-500">
          Loading your MegAI profile...
        </p>
      </main>
    );
  }

  // Not authenticated
  if (!user) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-[#F7F9FC]">
        <h2 className="text-xl font-bold text-slate-900">
          Please sign in
        </h2>

        <Link
          href="/"
          className="mt-4 font-medium text-blue-600 hover:underline"
        >
          Return to Home
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F7F9FC] px-4 py-10 text-slate-900">
      <div className="mx-auto max-w-4xl">

        {/* Back to Dashboard */}
        <Link
          href="/dashboard"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-blue-600"
        >
          <span aria-hidden="true">←</span>
          Back to Dashboard
        </Link>

        {/* Page Title */}
        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-blue-600">
            MegAI Account
          </p>

          <h1 className="text-3xl font-bold tracking-tight">
            My Profile
          </h1>

          <p className="mt-2 text-slate-500">
            Manage your personal information and
            account settings.
          </p>
        </div>

        {/* Profile Header */}
        <section className="mb-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center gap-5">

            <div className="relative h-24 w-24 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-sm">
              <Image
                src="/profile.jpg"
                alt="Profile"
                fill
                sizes="96px"
                className="object-contain p-2"
              />
            </div>

            <div className="min-w-0 flex-1">
              <h2 className="text-2xl font-bold">
                {user.name}
              </h2>

              <p className="mt-1 break-all text-sm text-slate-500">
                {user.email}
              </p>

              <div className="mt-3">
                <span
                  className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${
                    user.emailVerified
                      ? "bg-green-100 text-green-700"
                      : "bg-amber-100 text-amber-700"
                  }`}
                >
                  {user.emailVerified
                    ? "✓ Email Verified"
                    : "Email Not Verified"}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Error */}
        {error && (
          <div
            role="alert"
            className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
          >
            {error}
          </div>
        )}

        {/* Success */}
        {message && (
          <div
            role="status"
            className="mb-5 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-800"
          >
            {message}
          </div>
        )}

        {/* Personal Information Form */}
        <form
          onSubmit={handleSave}
          className="mb-6 rounded-2xl border border-slate-200 bg-white p-7 shadow-sm"
        >
          <div className="mb-6">
            <h2 className="text-xl font-bold">
              Personal Information
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Update your personal details below.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

            {/* Full Name */}
            <div>
              <label
                htmlFor="profile-name"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Full Name
              </label>

              <input
                id="profile-name"
                type="text"
                required
                maxLength={100}
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>

            {/* Date of Birth */}
            <div>
              <label
                htmlFor="profile-dob"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Date of Birth
              </label>

              <input
                id="profile-dob"
                type="date"
                autoComplete="bday"
                value={dateOfBirth}
                onChange={(e) =>
                  setDateOfBirth(e.target.value)
                }
                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>
          </div>

          {/* Residential Address */}
          <div className="mt-8">
            <div className="mb-5 border-t border-slate-100 pt-7">
              <h3 className="text-lg font-bold">
                Residential Address
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Add or update your residential address.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

              {/* Address Line 1 */}
              <div className="md:col-span-2">
                <label
                  htmlFor="address-line-1"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Address Line 1
                </label>

                <input
                  id="address-line-1"
                  type="text"
                  maxLength={200}
                  autoComplete="address-line1"
                  placeholder="House number and street name"
                  value={addressLine1}
                  onChange={(e) =>
                    setAddressLine1(e.target.value)
                  }
                  className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-500"
                />
              </div>

              {/* Address Line 2 */}
              <div className="md:col-span-2">
                <label
                  htmlFor="address-line-2"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Address Line 2 (Optional)
                </label>

                <input
                  id="address-line-2"
                  type="text"
                  maxLength={200}
                  autoComplete="address-line2"
                  placeholder="Apartment, building, floor, etc."
                  value={addressLine2}
                  onChange={(e) =>
                    setAddressLine2(e.target.value)
                  }
                  className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-500"
                />
              </div>

              {/* City */}
              <div>
                <label
                  htmlFor="city"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  City
                </label>

                <input
                  id="city"
                  type="text"
                  maxLength={200}
                  autoComplete="address-level2"
                  placeholder="City"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-500"
                />
              </div>

              {/* County */}
              <div>
                <label
                  htmlFor="county"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  County / State / Region
                </label>

                <input
                  id="county"
                  type="text"
                  maxLength={200}
                  autoComplete="address-level1"
                  placeholder="County or region"
                  value={county}
                  onChange={(e) =>
                    setCounty(e.target.value)
                  }
                  className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-500"
                />
              </div>

              {/* Country */}
              <div>
                <label
                  htmlFor="country"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Country
                </label>

                <input
                  id="country"
                  type="text"
                  maxLength={200}
                  autoComplete="country-name"
                  placeholder="Country"
                  value={country}
                  onChange={(e) =>
                    setCountry(e.target.value)
                  }
                  className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-500"
                />
              </div>

              {/* Postcode */}
              <div>
                <label
                  htmlFor="postcode"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Postcode / ZIP Code
                </label>

                <input
                  id="postcode"
                  type="text"
                  maxLength={200}
                  autoComplete="postal-code"
                  placeholder="Postcode"
                  value={postcode}
                  onChange={(e) =>
                    setPostcode(e.target.value)
                  }
                  className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-500"
                />
              </div>

            </div>
          </div>

          {/* Save Button */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-6">

            <p className="text-xs text-slate-400">
              Your details will be saved to your MegAI account.
            </p>

            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-[#102C52] px-7 py-3 font-semibold text-white transition hover:bg-blue-800 disabled:opacity-50"
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>

        {/* Email and Verification */}
        <section className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">

          <h2 className="text-xl font-bold">
            Email & Verification
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Manage your email address securely.
          </p>

          {/* Current Email */}
          <div className="mt-6">
            <p className="mb-2 text-sm font-medium text-slate-600">
              Current Email Address
            </p>

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-slate-50 p-4">

              <span className="break-all font-medium">
                {user.email}
              </span>

              <span
                className={`text-xs font-semibold ${
                  user.emailVerified
                    ? "text-green-700"
                    : "text-amber-700"
                }`}
              >
                {user.emailVerified
                  ? "Verified"
                  : "Not Verified"}
              </span>

            </div>
          </div>

          {/* Change Email Form */}
          <form
            onSubmit={handleChangeEmail}
            className="mt-6"
          >
            <label
              htmlFor="new-email"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Change Email Address
            </label>

            <input
              id="new-email"
              type="email"
              required
              maxLength={254}
              autoComplete="off"
              placeholder="Enter your new email address"
              value={newEmail}
              onChange={(e) =>
                setNewEmail(e.target.value)
              }
              className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
            />

            <p className="mt-2 text-xs leading-relaxed text-slate-500">
              For security reasons, confirm the change
              using your existing email address and
              verify your new email address.
            </p>

            {emailMessage && (
              <div
                role="status"
                className="mt-4 rounded-lg border border-blue-100 bg-blue-50 p-4 text-sm text-blue-700"
              >
                {emailMessage}
              </div>
            )}

            <button
              type="submit"
              disabled={changingEmail}
              className="mt-5 rounded-lg border border-[#102C52] px-6 py-3 font-semibold text-[#102C52] transition hover:bg-slate-100 disabled:opacity-50"
            >
              {changingEmail
                ? "Processing..."
                : "Change Email"}
            </button>
          </form>

        </section>

        {/* Footer */}
        <p className="mt-9 text-center text-xs text-slate-400">
          MegAI · Personal Account Management
        </p>

      </div>
    </main>
  );
}

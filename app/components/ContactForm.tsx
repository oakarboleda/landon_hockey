"use client";

import { useState, type FormEvent } from "react";

interface FormErrors {
    name?: string;
    email?: string;
}

export function ContactForm() {
    const [name, setName] = useState("");
    const [organization, setOrganization] = useState("");
    const [role, setRole] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [errors, setErrors] = useState<FormErrors>({});
    const [status, setStatus] = useState("");

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const trimmedName = name.trim();
        const trimmedEmail = email.trim();
        const nextErrors: FormErrors = {};

        if (!trimmedName) {
            nextErrors.name = "Enter your name.";
        }
        if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
            nextErrors.email = "Enter an email like name@example.com.";
        }

        setErrors(nextErrors);

        if (nextErrors.name || nextErrors.email) {
            const firstId = nextErrors.name ? "f-name" : "f-email";
            document.getElementById(firstId)?.focus();
            return;
        }

        const firstName = trimmedName.split(" ")[0];
        setStatus(
            firstName
                ? `Thanks, ${firstName}. We reply within one working day.`
                : "Thanks. We reply within one working day."
        );

        setName("");
        setOrganization("");
        setRole("");
        setEmail("");
        setMessage("");
    };

    return (
        <form className="form" onSubmit={handleSubmit} noValidate>
            <div className="field">
                <label htmlFor="f-name">
                    Name <span aria-hidden="true">*</span>
                </label>
                <input
                    id="f-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "f-name-error" : undefined}
                />
                {errors.name && (
                    <p className="field-error" id="f-name-error">
                        {errors.name}
                    </p>
                )}
            </div>

            <div className="field">
                <label htmlFor="f-org">Organization</label>
                <input
                    id="f-org"
                    name="organization"
                    type="text"
                    autoComplete="organization"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                />
            </div>

            <div className="field">
                <label htmlFor="f-role">Role</label>
                <select
                    id="f-role"
                    name="role"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                >
                    <option value="">Select a role</option>
                    <option value="Coach">Coach</option>
                    <option value="Scout">Scout</option>
                    <option value="Parent or guardian">Parent or guardian</option>
                    <option value="Hockey advisor">Hockey advisor</option>
                    <option value="Other">Other</option>
                </select>
            </div>

            <div className="field">
                <label htmlFor="f-email">
                    Email <span aria-hidden="true">*</span>
                </label>
                <input
                    id="f-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    spellCheck={false}
                    placeholder="name@example.com"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "f-email-error" : undefined}
                />
                {errors.email && (
                    <p className="field-error" id="f-email-error">
                        {errors.email}
                    </p>
                )}
            </div>

            <div className="field">
                <label htmlFor="f-message">Message</label>
                <textarea
                    id="f-message"
                    name="message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                />
            </div>

            <button className="button button-primary" type="submit">
                Send inquiry
            </button>
            <p className="form-status" role="status">
                {status}
            </p>
        </form>
    );
}

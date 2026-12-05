"use server"
import { API_URL } from "@/config/config"
import { redirect } from "next/navigation"


type ContactFormState = {
    success: boolean
    message: string
    errors?: Record<string, string[]>
}

export async function submitContactForm(
    _prevState: ContactFormState,
    formData: FormData
): Promise<ContactFormState> {
    const payload = {
        name: String(formData.get("name") ?? "").trim(),
        email: String(formData.get("email") ?? "").trim(),
        phone: String(formData.get("phone") ?? "").trim(),
        course: String(formData.get("course") ?? "").trim(),
        message: String(formData.get("query") ?? "").trim(),
    }

    if (!API_URL) {
        return {
            success: false,
            message: "The contact form is temporarily unavailable. Please try again later.",
        }
    }

    let response: Response
    try {
        response = await fetch(`${API_URL.replace(/\/+$/, "")}/technorazz-contact-form`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json",
            },
            body: JSON.stringify(payload),
            cache: "no-store",
        })
    } catch {
        return {
            success: false,
            message: "Unable to submit your request. Please try again.",
        }
    }

    let data: {
        success?: boolean
        message?: string
        errors?: Record<string, string[] | string>
    }
    try {
        data = await response.json()
    } catch {
        return {
            success: false,
            message: "Unable to submit your request. Please try again.",
        }
    }

    if (!response.ok || data.success === false) {
        const errors = Object.fromEntries(
            Object.entries(data.errors ?? {}).map(([field, messages]) => [
                field,
                Array.isArray(messages) ? messages : [messages],
            ])
        )
        return {
            success: false,
            message: data.message ?? "Please check the form and try again.",
            errors,
        }
    }

    redirect("/thank-you")
}
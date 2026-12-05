"use client"

import { submitContactForm } from "@/actions/submitContactForm";
import { useActionState } from "react"

const initialState: {
    success: boolean
    message: string
    errors?: Record<string, string[]>
} = { success: false, message: "" };

export default function ContactForm() {
    const [state, formAction, isPending] = useActionState(submitContactForm, initialState);

    return (
        <form action={formAction}>
            <h3>Submit Your Request</h3>
            {/* {state.message && (
                <p className="field_error" role="alert">
                    {state.message}
                </p>
            )} */}

            <div className="form-group">
                <input type="text" name="name" placeholder="Name*" aria-label="Name" />
                {state.errors?.name?.[0] && <span className="field_error">{state.errors.name[0]}</span>}
            </div>

            <div className="form-group">
                <input type="email" name="email" placeholder="Email Address*" aria-label="Email Address" />
                {state.errors?.email?.[0] && <span className="field_error">{state.errors.email[0]}</span>}
            </div>
            
            <div className="form-group">
                <input type="text" name="phone" placeholder="Telephone Number*" aria-label="Telephone Number" />
                {state.errors?.phone?.[0] && <span className="field_error">{state.errors.phone[0]}</span>}
            </div>
            
            <div className="form-group">
                <input type="text" name="course" placeholder="Course Interested in" aria-label="Course Interested in" />
                {state.errors?.course?.[0] && <span className="field_error">{state.errors.course[0]}</span>}
            </div>
            
            <div className="form-group">
                <textarea name="query" rows={3} placeholder="How can we help?" aria-label="How can we help?" />
                {state.errors?.message?.[0] && <span className="field_error">{state.errors.message[0]}</span>}
            </div>

            <button type="submit" disabled={isPending} aria-busy={isPending}>
                {isPending ? "Submitting..." : "Submit"}
            </button>
        </form>
    )
}
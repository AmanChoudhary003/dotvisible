"use client";

import Image from "next/image";
import { useActionState, useState } from "react";
import { submitContactForm, type FormState } from "../action/action";

const SERVICE_OPTIONS = ["Cinema ads", "Outdoor", "Digital", "Not sure yet"];

const initialState: FormState = {
  success: false,
  message: "",
};




export default function ContactForm() {
  const [selectedService, setSelectedService] = useState<string>("Cinema ads");
  const [state, formAction, isPending] = useActionState(
    submitContactForm,
    initialState,
  );
  return (
    <div className="min-h-screen p-5  pt-30 sm:p-0 bg-black -mb-5 sm:flex justify-center items-center">
      <div className=" text-white sm:mr-5">
        <p>
          <i>Let’s start something together.</i>
        </p>
        <p className="text-4xl sm:text-8xl">
          Ready? <br /> Let’s{" "}
          <span className="text-(--color-highlight)">
            <i>talk.</i>
          </span>
        </p>
        <div className="mb-5 flex justify-center sm:justify-start my-5">
          <div className="flex justify-center  flex-wrap border-r border-gray-500">
            <Image
              src={`/images/calling.png`}
              width={100}
              height={100}
              alt="dotvisible"
              className="w-10"
            />

            <p className="w-full text-center"> +91-73558 90917</p>
          </div>
          <div className="flex justify-center flex-wrap">
            <Image
              src={`/images/mail.png`}
              width={100}
              height={100}
              alt="dotvisible"
              className="w-10"
            />
            <p className="w-full text-center">info@dotvisible.in</p>
          </div>
        </div>
      </div>
      <div className="sm:ml-5 ">
        <div className="p-5 sm:p-10 bg-(--color-primary) rounded-2xl">
          <p className="mb-5 text-2xl sm:text-4xl text-center font-bold">
            Let's get you started!
          </p>
          <form action={formAction} className="p-5   bg-white rounded-lg ">
            <div>
              <label
                htmlFor="name"
                className="block text-[.6rem] font-medium text-gray-700"
              >
                <i>Your Name*</i>
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                placeholder="Your name"
                className="mt-1 block w-full   border-b border-gray-500 px-3 py-2 text-gray-900 shadow-sm focus:border-b-(--color-highlight) focus:outline-none "
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="block text-[.6rem] font-medium text-gray-700"
              >
                <i>Your Email*</i>
              </label>
              <input
                type="text"
                id="email"
                name="email"
                required
                placeholder="your@example.com"
                className="mt-1 block w-full   border-b border-gray-500 px-3 py-2 text-gray-900 shadow-sm focus:border-b-(--color-highlight) focus:outline-none "
              />
            </div>
            <div>
              <label
                htmlFor="whatsapp"
                className="block text-[.6rem] font-medium text-gray-700"
              >
                <i>Your WhatsApp Number*</i>
              </label>
              <input
                type="tel"
                id="whatsapp"
                name="whatsapp"
                required
                placeholder="+91 98765 43210"
                className="mt-1 block w-full   border-b border-gray-500 px-3 py-2 text-gray-900 shadow-sm focus:border-b-(--color-highlight) focus:outline-none "
              />
            </div>

            <div>
              <p className="block text-[.6rem] my-2 font-medium text-gray-700">
                <i> What do you need?</i>
              </p>
              <input type="hidden" name="service" value={selectedService} />
              <div className="flex flex-wrap gap-2">
                {SERVICE_OPTIONS.map((option) => {
                  const isSelected = selectedService === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setSelectedService(option)}
                      className={`rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
                        isSelected
                          ? "border-[#111111] bg-[#111111] text-white"
                          : "border-neutral-200 bg-white text-neutral-700 hover:border-neutral-400"
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>
            <div>
              <label
                htmlFor="about"
                className="block text-[.6rem] font-medium text-gray-700"
              >
                <i> Tell us about your brand</i>
              </label>
              <textarea
                id="about"
                name="about"
                rows={2}
                className="mt-1 block w-full resize-none border-0 border-b border-neutral-200 bg-transparent px-0 py-2 text-sm text-neutral-900 focus:border-b-(--color-highlight) focus:outline-none "
              />
            </div>
            <div className="pt-2">
              <button
                type="submit"
                disabled={isPending}
                className="w-full rounded-full bg-[#111111] px-6 py-3.5 text-sm font-semibold text-white transition-opacity hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isPending ? "Sending..." : "Send message"}
              </button>
            </div>
            {state.message && (
              <p
                className={`text-center text-xs font-medium mt-5 ${
                  state.success ? "text-green-600" : "text-red-600"
                }`}
              >
                {state.message}
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}

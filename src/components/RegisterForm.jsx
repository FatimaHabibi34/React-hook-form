import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";


const schema = yup.object({
  fullName: yup
    .string()
    .required("Full Name is required")
    .min(3, "Minimum 3 characters"),

  email: yup
    .string()
    .required("Email is required")
    .email("Invalid email"),

  password: yup
    .string()
    .required("Password is required")
    .min(8, "Minimum 8 characters")
    .matches(/\d/, "Must include a number"),

  confirmPassword: yup
    .string()
    .required("Confirm your password")
    .oneOf([yup.ref("password")], "Passwords must match"),

  terms: yup
    .boolean()
    .oneOf([true], "You must accept terms"),
});

export default function RegisterForm() {
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data) => {
    console.log(data);
    setSuccess(true);
  };

  return (
    <div className="min-h-dvh grid place-items-center bg-neutral-100 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-lg border border-neutral-200">

        <h2 className="text-2xl font-semibold text-center mb-6">
          Register
        </h2>

        {success && (
          <div className="mb-4 rounded-lg bg-green-100 text-green-700 px-3 py-2 text-sm">
            Registration Successful!
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

          
          <div>
            <label className="block text-sm font-medium mb-1">
              Full Name
            </label>
            <input
              {...register("fullName")}
              className={`w-full rounded-lg border px-3 py-2 text-sm outline-none transition
                ${errors.fullName
                  ? "border-red-500 focus:ring-2 focus:ring-red-400"
                  : "border-neutral-300 focus:ring-2 focus:ring-blue-400"
                }`}
            />
            {errors.fullName && (
              <p className="text-xs text-red-500 mt-1">
                {errors.fullName.message}
              </p>
            )}
          </div>

          
          <div>
            <label className="block text-sm font-medium mb-1">
              Email
            </label>
            <input
              type="email"
              {...register("email")}
              className={`w-full rounded-lg border px-3 py-2 text-sm outline-none transition
                ${errors.email
                  ? "border-red-500 focus:ring-2 focus:ring-red-400"
                  : "border-neutral-300 focus:ring-2 focus:ring-blue-400"
                }`}
            />
            {errors.email && (
              <p className="text-xs text-red-500 mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          
          <div>
            <label className="block text-sm font-medium mb-1">
              Password
            </label>
            <input
              type="password"
              {...register("password")}
              className={`w-full rounded-lg border px-3 py-2 text-sm outline-none transition
                ${errors.password
                  ? "border-red-500 focus:ring-2 focus:ring-red-400"
                  : "border-neutral-300 focus:ring-2 focus:ring-blue-400"
                }`}
            />
            {errors.password && (
              <p className="text-xs text-red-500 mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          
          <div>
            <label className="block text-sm font-medium mb-1">
              Confirm Password
            </label>
            <input
              type="password"
              {...register("confirmPassword")}
              className={`w-full rounded-lg border px-3 py-2 text-sm outline-none transition
                ${errors.confirmPassword
                  ? "border-red-500 focus:ring-2 focus:ring-red-400"
                  : "border-neutral-300 focus:ring-2 focus:ring-blue-400"
                }`}
            />
            {errors.confirmPassword && (
              <p className="text-xs text-red-500 mt-1">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>

          
          <div>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" {...register("terms")} />
              Accept Terms & Conditions
            </label>
            {errors.terms && (
              <p className="text-xs text-red-500 mt-1">
                {errors.terms.message}
              </p>
            )}
          </div>

          
          <button
            type="submit"
            className="w-full rounded-lg bg-blue-600 text-white py-2 text-sm font-medium hover:bg-blue-700 active:scale-[0.99] transition"
          >
            Register
          </button>

        </form>
      </div>
    </div>
  );
}
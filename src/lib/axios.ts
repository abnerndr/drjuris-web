/* eslint-disable @typescript-eslint/no-explicit-any */
import { authService } from "@/service/auth";
import axios from "axios";

function getInstance() {
	const api = axios.create({
		baseURL: process.env.NEXT_PUBLIC_API_URL,
		timeout: 10000,
		headers: {
			"Content-Type": "application/json",
		},
	});

	api.interceptors.request.use((config) => {
		const token = authService.getToken();
		if (token) {
			config.headers["Authorization"] = `Bearer ${token}`;
		}
		return config;
	});

	return api;
}

export const http = getInstance();

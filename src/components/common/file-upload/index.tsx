"use client";

import { AcrobatIcon } from "@/components/svgs/acrobat-icon";
import { CsvIcon } from "@/components/svgs/csv-icon";
import { DocIcon } from "@/components/svgs/doc-icon";
import { ImageGalleryIcon } from "@/components/svgs/image-gallery-icon";
import { MarkCheckIcon } from "@/components/svgs/mark-check-icon";
import { SpreadsheetIcon } from "@/components/svgs/spreadsheet-icon";
import { TxtFileIcon } from "@/components/svgs/txt-icon";
import { Progress } from "@/components/ui/progress";
import { TrashIcon, UploadIcon } from "lucide-react";
import { useEffect, useRef, useState, type JSX } from "react";

// File extension icons mapping
const FILE_EXTENSIONS: Record<string, JSX.Element> = {
	default: <MarkCheckIcon />,
	doc: <DocIcon />,
	docx: <DocIcon />,
	pdf: <AcrobatIcon />,
	xls: <SpreadsheetIcon />,
	xlsx: <SpreadsheetIcon />,
	csv: <CsvIcon />,
	txt: <TxtFileIcon />,
	png: <ImageGalleryIcon />,
	jpg: <ImageGalleryIcon />,
	jpge: <ImageGalleryIcon />,
};

export interface FileObject {
	file: File;
	name: string;
	ext: string;
	size: string;
	progress: number;
	icon: JSX.Element;
	uploading: boolean;
}

// Helper function to format file size
const formatFileSize = (bytes: number) => {
	if (bytes === 0) return "0 Bytes";
	const k = 1024;
	const sizes = ["Bytes", "KB", "MB", "GB"];
	const i = Math.floor(Math.log(bytes) / Math.log(k));
	return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
};

interface FileUploadProps {
	value?: FileObject[];
	onChange: (files: FileObject[]) => void;
}

export default function FileUpload({ onChange, value = [] }: FileUploadProps) {
	const [files, setFiles] = useState<FileObject[]>([]);
	const [dragActive, setDragActive] = useState(false);
	const fileInputRef = useRef<HTMLInputElement>(null);

	// Update internal state when value from props changes
	useEffect(() => {
		setFiles(value);
	}, [value]);

	// Handle file selection
	const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const selectedFiles = e.target.files as FileList;
		if (selectedFiles.length > 0) {
			addFiles(selectedFiles);
		}
	};

	// Add files to state with upload simulation

	const addFiles = (selectedFiles: FileList) => {
		const newFiles: FileObject[] = Array.from(selectedFiles).map((file) => {
			const ext = file.name.split(".").pop()?.toLowerCase() || "";
			return {
				file,
				name: file.name.substring(0, file.name.lastIndexOf(".")),
				ext,
				size: formatFileSize(file.size),
				progress: 0,
				icon: FILE_EXTENSIONS[ext] || FILE_EXTENSIONS.default,
				uploading: true,
			};
		});

		const updatedFiles = [...files, ...newFiles];
		setFiles(updatedFiles);
		onChange(updatedFiles);

		// Simulate upload progress
		newFiles.forEach((fileObj) => {
			const timer = setInterval(() => {
				setFiles((prev: FileObject[]) => {
					const updated = [...prev];
					const fileIndex = updated.findIndex((f) => f.name === fileObj.name && f.ext === fileObj.ext);

					if (fileIndex !== -1) {
						if (updated[fileIndex].progress >= 100) {
							updated[fileIndex].uploading = false;
							clearInterval(timer);
						} else {
							updated[fileIndex].progress += 5;
						}
					}

					return updated;
				});
			}, 100);
		});
	};

	// Remove file from state
	const removeFile = (fileName: string, fileExt: string) => {
		const updatedFiles = files.filter((file) => !(file.name === fileName && file.ext === fileExt));
		setFiles(updatedFiles);
		onChange(updatedFiles);
	};

	// Handle drag events
	const handleDrag = (e: React.DragEvent<HTMLDivElement>): void => {
		e.preventDefault();
		e.stopPropagation();

		if (e.type === "dragenter" || e.type === "dragover") {
			setDragActive(true);
		} else if (e.type === "dragleave") {
			setDragActive(false);
		}
	};

	// Handle drop event
	const handleDrop = (e: React.DragEvent<HTMLDivElement>): void => {
		e.preventDefault();
		e.stopPropagation();
		setDragActive(false);

		if (e.dataTransfer.files.length > 0) {
			addFiles(e.dataTransfer.files);
		}
	};

	// Handle click on upload area
	const handleUploadClick = () => {
		fileInputRef.current?.click();
	};

	const handleCalculateTotalMB = () => {
		const totalMB = files.reduce((acc, file) => acc + file.file.size, 0) / (1024 * 1024);
		return Math.round(totalMB * 100) / 100;
	};

	return (
		<div className="w-full ">
			<div
				className={`cursor-pointer p-12 flex justify-center bg-background border ${
					dragActive ? "border-blue-600" : "border-dashed border-foreground/25"
				} rounded-xl dark:bg-foreground/80 dark:border-foreground/60`}
				onClick={handleUploadClick}
				onDragEnter={handleDrag}
				onDragLeave={handleDrag}
				onDragOver={handleDrag}
				onDrop={handleDrop}
			>
				<div className="text-center">
					<span className="inline-flex justify-center items-center size-16 bg-foreground/5 text-foreground/80 rounded-full dark:bg-foreground/75 dark:text-foreground/20">
						<UploadIcon className="shrink-0 size-6" />
					</span>

					<div className="mt-4 flex flex-wrap justify-center text-sm/6 text-foreground/60">
						<span className="pe-1 font-medium text-foreground/80 dark:text-foreground/20">Solte seu arquivo aqui ou</span>
						<span className="bg-background font-semibold text-blue-600 hover:text-blue-700 rounded-lg decoration-2 hover:underline focus-within:outline-hidden focus-within:ring-2 focus-within:ring-blue-600 focus-within:ring-offset-2 dark:bg-foreground/80 dark:text-blue-500 dark:hover:text-blue-600">
							Clique
						</span>
					</div>

					<p className="mt-1 text-xs text-foreground/40 dark:text-foreground/40">Os arquivos selecionados tem {handleCalculateTotalMB()}MB.</p>
				</div>
			</div>

			<input ref={fileInputRef} type="file" className="hidden" onChange={handleFileChange} />

			{files.length > 0 && (
				<div className="mt-4 space-y-2">
					{files.map((fileObj, index) => (
						<div key={`${fileObj.name}-${fileObj.ext}-${index}`} className="p-3 bg-white border border-solid border-gray-300 rounded-xl dark:bg-neutral-800 dark:border-neutral-600">
							<div className="mb-1 flex justify-between items-center">
								<div className="flex items-center gap-x-3">
									<span className="size-10 flex justify-center items-center border border-gray-200 text-gray-500 rounded-lg dark:border-neutral-700 dark:text-neutral-500">{fileObj.icon}</span>
									<div>
										<p className="text-sm font-medium text-gray-800 dark:text-white">
											<span className="truncate inline-block max-w-75 align-bottom">{fileObj.name}</span>.{fileObj.ext}
										</p>
										<p className="text-xs text-gray-500 dark:text-neutral-500">{fileObj.size}</p>
									</div>
								</div>
								<div className="flex items-center gap-x-2">
									<button
										type="button"
										className="text-gray-500 hover:text-gray-800 focus:outline-hidden focus:text-gray-800 dark:text-neutral-500 dark:hover:text-neutral-200 dark:focus:text-neutral-200 cursor-pointer"
										onClick={() => removeFile(fileObj.name, fileObj.ext)}
									>
										<TrashIcon className="shrink-0 size-4" />
									</button>
								</div>
							</div>

							<div className="flex items-center gap-x-3 whitespace-nowrap">
								<Progress value={fileObj.progress} className="h-2 w-full bg-gray-200 dark:bg-neutral-700" />
								<div className="w-10 text-end">
									<span className="text-sm text-gray-800 dark:text-white">{Math.round(fileObj.progress)}%</span>
								</div>
							</div>
						</div>
					))}
				</div>
			)}
		</div>
	);
}

import { AlertProps } from "@/types/alert";
import { X } from "lucide-react";

export default function ErrorAlert({ title, description }: AlertProps) {
	return (
		<div className="rounded-md bg-red-50 p-4 my-2">
			<div className="flex">
				<div className="shrink-0">
					<X aria-hidden="true" className="size-5 text-red-400" />
				</div>
				<div className="ml-3">
					<h3 className="text-sm font-medium text-red-800">{title}</h3>
					<div className="mt-2 text-sm text-red-700">
						<ul role="list" className="list-disc space-y-1 pl-5">
							<li>{description}</li>
						</ul>
					</div>
				</div>
			</div>
		</div>
	);
}

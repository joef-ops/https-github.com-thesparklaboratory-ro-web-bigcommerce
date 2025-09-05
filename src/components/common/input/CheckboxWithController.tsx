import type { CheckboxProps } from "@mui/material";
import { Checkbox } from "@mui/material";
import type { Control, FieldValues, Path } from "react-hook-form";
import { Controller } from "react-hook-form";

export type CheckboxWithControllerProps<T extends FieldValues> = {
	control: Control<T>;
	name: Path<T>;
} & Pick<CheckboxProps, "required" | "disabled">;

export function CheckboxWithController<T extends FieldValues>({
	control,
	name,
	disabled,
	required,
}: CheckboxWithControllerProps<T>) {
	return (
		<Controller
			control={control}
			name={name}
			rules={{ required }}
			render={({ field }) => {
				const { name, ref, onChange, value } = field;
				return (
					<Checkbox
						{...{
							name,
							disabled,
							onChange: (e) => onChange(e.target.checked),
							ref,
							checked: value,
						}}
					/>
				);
			}}
		/>
	);
}

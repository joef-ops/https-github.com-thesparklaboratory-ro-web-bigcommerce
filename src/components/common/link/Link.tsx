import {
    Link as MaterialLink,
} from "@mui/material";
import type { LinkProps as MaterialLinkProps } from "@mui/material/Link";

export type LinkProps = MaterialLinkProps;

export function Link(props: LinkProps) {
    return (
        <MaterialLink {...props}/>
    );
}

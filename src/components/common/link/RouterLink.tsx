import type { LinkProps as RrdLinkProps } from "react-router";
import { Link as RrdLink } from "react-router";
import type { LinkProps } from "./Link";
import { Link } from "./Link";

export type RouterLinkProps = RrdLinkProps & LinkProps;
export const RouterLink = (props: RouterLinkProps) => {
	return <Link {...{ component: RrdLink, ...props }} />;
};

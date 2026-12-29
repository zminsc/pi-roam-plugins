// Puts the theme into every page's head, so the first frame is already drawn in it.

import { defineFacet } from "@earendil-works/pi-roam/v1";
import { PageHeadScripts } from "@earendil-works/pi-roam/v1/server";
import { HEAD_SCRIPT } from "./theme.ts";

export default defineFacet((_host, self) => {
	self.contribute(PageHeadScripts, { source: HEAD_SCRIPT, when: "always" });
});

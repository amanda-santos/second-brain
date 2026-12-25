import { mountSuspended } from "@nuxt/test-utils/runtime";
import { describe, expect, it } from "vite-plus/test";
import MedicalDisclaimer from "../../layers/base/app/components/medical-disclaimer.vue";

describe("medical disclaimer", () => {
  it("states it is not medical advice and lists warning signs", async () => {
    const wrapper = await mountSuspended(MedicalDisclaimer, { route: "/" });

    expect(wrapper.text()).toContain("does not give medical advice");
    expect(wrapper.text()).toContain("blood in your stool");
  });

  it("renders in Portuguese", async () => {
    const wrapper = await mountSuspended(MedicalDisclaimer, { route: "/pt" });

    expect(wrapper.text()).toContain("não oferece orientação médica");
    expect(wrapper.text()).toContain("sangue nas fezes");
  });
});

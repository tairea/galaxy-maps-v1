import { shallowMount } from "@vue/test-utils";
import { expect, it, vi } from "vitest";
import Vue from "vue";
import vuetify from "@/plugins/vuetify";
import CreateEditDeleteNodeDialog from "../CreateEditDeleteNodeDialog.vue";

vi.mock("@/lib/ff", () => ({}));
vi.mock("@/store/firestoreConfig", () => ({}));
vi.mock("@/store/index", () => ({ default: () => ({}) }));

it("keeps the title entered as the new node dialog opens", async () => {
  const currentNode = Vue.observable({ label: "" });
  const wrapper = shallowMount(CreateEditDeleteNodeDialog, {
    vuetify,
    propsData: { dialog: true, editing: false, currentNode },
    stubs: {
      VTextField: {
        props: ["label", "value", "autofocus"],
        template: '<input :aria-label="label" :value="value" :autofocus="autofocus" />',
        mounted() {
          // Enter text as soon as the field mounts, before the dialog finishes mounting.
          if (this.label === "Node title") this.$emit("input", "Orbits");
        },
      },
    },
  });

  await wrapper.vm.$nextTick();
  const title = wrapper.get('input[aria-label="Node title"]');
  expect(title.attributes("autofocus")).toBeUndefined();
  expect(title.element.value).toBe("Orbits");
  expect(currentNode.label).toBe("Orbits");
  wrapper.destroy();
});

import imageUrlBuilder from "@sanity/image-url";

export const dataset = { projectId: "47cxm74h", dataset: "production" };
const builder = imageUrlBuilder(dataset);

export const urlFor = (source) => builder.image(source);

import ProjectPage, { projectMetadata } from "../../../project";

export { generateStaticParams } from "../../../project";
export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export function generateMetadata(props: Props) {
  return projectMetadata(props, true);
}

export default function Page({ params }: Props) {
  return <ProjectPage en={true} params={params} />;
}

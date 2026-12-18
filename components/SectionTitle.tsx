interface SectionTitleProps {
  num: string;
  title: string;
}

export default function SectionTitle({ title }: SectionTitleProps) {
  return (
    <div className="section-heading">
      <h2>{title}<span>.</span></h2>
      <div aria-hidden="true" />
    </div>
  );
}

/** Renders a trusted, app-generated SVG/HTML string. */
const Raw = ({ html, style }) => <span style={{ display: 'contents', ...style }} dangerouslySetInnerHTML={{ __html: html }} />;
export default Raw;

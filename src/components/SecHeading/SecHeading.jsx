import React from 'react';
import './SecHeading.css';
import defaultViyashIcon from './assets/viyash-iocn.webp';

/**
 * Reusable Section Heading Component
 *
 * Structure:
 * - Title
 * - Line + Icon + Line divider
 * - Optional description
 *
 * @param {Object} props
 * @param {React.ReactNode} [props.title] - Heading text or node
 * @param {React.ReactNode} [props.description] - Description text or node
 * @param {React.ReactNode} [props.desc] - Alias for description
 * @param {React.ReactNode} [props.descrip] - Alias for description
 * @param {React.ReactNode} [props.children] - Fallback for description if not explicitly provided
 * @param {React.ReactNode|string|boolean} [props.icon] - Custom icon (image src, SVG/JSX node), or false to hide
 * @param {boolean} [props.showIcon=true] - Whether to display the center icon
 * @param {boolean} [props.showDivider=true] - Whether to display the line-icon-line divider
 * @param {'center'|'left'|'right'} [props.align='center'] - Overall heading alignment
 * @param {'left'|'center'|'right'} [props.descAlign='left'] - Text alignment of description
 * @param {string|number} [props.maxWidth=1000] - Max width of description
 * @param {string} [props.as='h2'] - HTML tag for title ('h1', 'h2', 'h3', etc.)
 * @param {string} [props.leftLineColor] - Custom background color for left line (defaults to #F8931D)
 * @param {string} [props.rightLineColor] - Custom background color for right line (defaults to #00AFEF)
 * @param {string|number} [props.lineWidth] - Custom width for divider lines (defaults to 50px)
 * @param {string} [props.className=''] - Additional class name for root container
 * @param {string} [props.titleClassName=''] - Additional class name for title element
 * @param {string} [props.descClassName=''] - Additional class name for description element
 * @param {React.CSSProperties} [props.style] - Inline style for root container
 * @param {React.CSSProperties} [props.titleStyle] - Inline style for title
 * @param {React.CSSProperties} [props.descStyle] - Inline style for description
 */
const SecHeading = ({
  title,
  description,
  desc,
  descrip,
  children,
  icon = defaultViyashIcon,
  showIcon = true,
  showDivider = true,
  align = 'center',
  descAlign = 'left',
  maxWidth,
  as: Component = 'h2',
  leftLineColor,
  rightLineColor,
  lineWidth,
  className = '',
  titleClassName = '',
  descClassName = '',
  style,
  titleStyle,
  descStyle,
  ...rest
}) => {
  // Support description via multiple prop aliases or children
  const descriptionContent = description ?? desc ?? descrip ?? children;

  // Custom inline styles for divider lines if provided
  const leftLineStyle = {
    ...(leftLineColor ? { background: leftLineColor } : {}),
    ...(lineWidth ? { width: typeof lineWidth === 'number' ? `${lineWidth}px` : lineWidth } : {})
  };

  const rightLineStyle = {
    ...(rightLineColor ? { background: rightLineColor } : {}),
    ...(lineWidth ? { width: typeof lineWidth === 'number' ? `${lineWidth}px` : lineWidth } : {})
  };

  const resolvedDescStyle = {
    ...(maxWidth !== undefined
      ? { width: typeof maxWidth === 'number' ? `${maxWidth}px` : maxWidth }
      : {}),
    ...descStyle
  };

  // Render icon based on type (image string, React node, or default)
  const renderIcon = () => {
    if (!showIcon || icon === false || icon === null) return null;

    if (typeof icon === 'string') {
      return (
        <img
          src={icon}
          alt=""
          className="sec-heading-icon"
          aria-hidden="true"
        />
      );
    }

    return <span className="sec-heading-icon-wrap" aria-hidden="true">{icon}</span>;
  };

  return (
    <div
      className={`sec-heading sec-heading--${align} ${className}`.trim()}
      style={style}
      {...rest}
    >
      {/* Title */}
      {title && (
        <Component
          className={`sec-heading-title ${titleClassName}`.trim()}
          style={titleStyle}
        >
          {title}
        </Component>
      )}

      {/* Line + Icon + Line Divider */}
      {showDivider && (
        <div className="sec-heading-divider" aria-hidden="true">
          <div
            className="sec-heading-line-left"
            style={leftLineStyle}
          />
          {renderIcon()}
          <div
            className="sec-heading-line-right"
            style={rightLineStyle}
          />
        </div>
      )}

      {/* Optional Description */}
      {descriptionContent && (
        <p
          className={`sec-heading-desc sec-heading-desc--${descAlign} ${descClassName}`.trim()}
          style={resolvedDescStyle}
        >
          {descriptionContent}
        </p>
      )}
    </div>
  );
};

export default SecHeading;

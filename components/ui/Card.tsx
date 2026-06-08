interface CardProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  interactive?: boolean;
  as?: 'div' | 'article';
}

export function Card({
  children,
  interactive = false,
  as: Tag = 'div',
  className = '',
  ...props
}: CardProps) {
  const classes = [
    'card-base',
    interactive ? 'card-interactive' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <Tag className={classes} {...props}>
      {children}
    </Tag>
  );
}

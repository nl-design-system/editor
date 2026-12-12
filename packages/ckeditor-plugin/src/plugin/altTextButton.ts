let altTextButton = 'imageTextAlternative';

/** Names the toolbar button that opens the image alt text form, for a CMS that replaces CKEditor's own. */
export const setAltTextButton = (name: string): void => {
  altTextButton = name;
};

export const getAltTextButton = (): string => altTextButton;

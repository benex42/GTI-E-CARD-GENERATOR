'use client';

import { useRouter } from 'next/navigation';
import { useCard } from '../context/card-context';
import { fileToDataUrl } from '../utils/file-utils';

export default function DesignControls() {
  const router = useRouter();
  const {
    message,
    setMessage,
    setMessageEdited,
    theme,
    setTheme,
    textAlign,
    setTextAlign,
    headingSize,
    setHeadingSize,
    textSize,
    setTextSize,
    identitySize,
    setIdentitySize,
    identityAlign,
    setIdentityAlign,
    photo,
    setPhoto,
    photoSize,
    setPhotoSize,
    photoZoom,
    setPhotoZoom,
    photoPosition,
    setPhotoPosition,
    setPhotoCropOffset,
    history,
    saveHistory,
    undoDesign,
  } = useCard();
  const alignPhoto = (position) => {
    setPhotoPosition(position);
    setPhotoCropOffset({ x: 0, y: 0 });
  };
  const fitPhoto = () => {
    setPhotoZoom(100);
    alignPhoto('center');
  };
  return (
    <aside className="editor">
      <div className="editor-title">
        <div className="editor-actions">
          <button
            className="back-button"
            onClick={() => router.push('/details')}
            type="button"
          >
            ← Details
          </button>
          <button
            className="undo-button"
            onClick={undoDesign}
            disabled={!history.length}
            type="button"
          >
            ↶ Undo
          </button>
        </div>
        <p>STEP 02</p>
        <h2>Make it yours</h2>
      </div>
      <div className="editor-section">
        <div className="section-label">
          <span>Flyer theme</span>
          <small>Light · dark</small>
        </div>
        <div
          className="theme-picker"
          role="radiogroup"
          aria-label="Flyer theme"
        >
          {[
            ['light', 'Light', '☼'],
            ['dark', 'Dark', '☾'],
          ].map(([value, label, icon]) => (
            <button
              key={value}
              className={`theme-choice ${theme === value ? 'selected' : ''}`}
              type="button"
              data-theme={value}
              aria-pressed={theme === value}
              onClick={() => {
                saveHistory();
                setTheme(value);
              }}
            >
              <span className="theme-icon" aria-hidden="true">
                {icon}
              </span>
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="editor-section">
        <div className="section-label">
          <span>Message &amp; text</span>
          <small>
            <span>{message.length}</span> / 170
          </small>
        </div>
        <textarea
          maxLength="170"
          value={message}
          onFocus={saveHistory}
          onChange={(event) => {
            setMessageEdited(true);
            setMessage(event.target.value);
          }}
        />
        <label className="range-label heading-size-control">
          Welcome size{' '}
          <input
            type="range"
            min="80"
            max="125"
            value={headingSize}
            onPointerDown={saveHistory}
            onChange={(event) => setHeadingSize(Number(event.target.value))}
          />
          <output>{headingSize}%</output>
        </label>
        <div className="toolbar" aria-label="Text formatting">
          <label className="range-label">
            Message size{' '}
            <input
              type="range"
              min="80"
              max="125"
              value={textSize}
              onPointerDown={saveHistory}
              onChange={(event) => setTextSize(Number(event.target.value))}
            />
            <output>{textSize}%</output>
          </label>
          <div className="alignment" role="group" aria-label="Text alignment">
            <button
              type="button"
              className={`format-button ${textAlign === 'left' ? 'selected' : ''}`}
              onClick={() => {
                saveHistory();
                setTextAlign('left');
              }}
              title="Align left"
            >
              ≡
            </button>
            <button
              type="button"
              className={`format-button ${textAlign === 'center' ? 'selected' : ''}`}
              onClick={() => {
                saveHistory();
                setTextAlign('center');
              }}
              title="Center text"
            >
              ☰
            </button>
          </div>
        </div>
      </div>
      <div className="editor-section upload-section">
        <div className="section-label">
          <span>Picture</span>
          <small>Optional</small>
        </div>
        <label className="upload-box">
          <b>+</b>
          <span>Upload a picture</span>
          <small>PNG or JPG · shown in a profile card</small>
          <input
            type="file"
            accept="image/*"
            onChange={(event) => {
              const input = event.currentTarget;
              const file = input.files?.[0];
              fileToDataUrl(file, (dataUrl) => {
                if (input.files?.[0] !== file) return;
                input.value = '';
                saveHistory();
                fitPhoto();
                setPhoto(dataUrl);
              });
            }}
          />
        </label>
        {photo && (
          <div className="photo-tools">
            <p className="photo-drag-hint">
              Drag the photo in the preview to position it.
            </p>
            <label className="range-label photo-size-control">
              Card size{' '}
              <input
                type="range"
                min="36"
                max="56"
                value={photoSize}
                onPointerDown={saveHistory}
                onChange={(event) => setPhotoSize(Number(event.target.value))}
              />
              <output>{photoSize}%</output>
            </label>
            <label className="range-label">
              Photo zoom{' '}
              <input
                type="range"
                min="100"
                max="160"
                value={photoZoom}
                onPointerDown={saveHistory}
                onChange={(event) => setPhotoZoom(Number(event.target.value))}
              />
              <output>{photoZoom}%</output>
            </label>
            <div className="tool-row">
              <span>Photo alignment</span>
              <div className="pill-controls">
                <button
                  className={`position-button ${photoPosition === 'center' ? 'selected' : ''}`}
                  onClick={() => {
                    saveHistory();
                    alignPhoto('center');
                  }}
                  type="button"
                >
                  Center
                </button>
                <button
                  className={`position-button ${photoPosition === 'top' ? 'selected' : ''}`}
                  onClick={() => {
                    saveHistory();
                    alignPhoto('top');
                  }}
                  type="button"
                >
                  Top
                </button>
              </div>
            </div>
            <button
              className="text-action"
              type="button"
              onClick={() => {
                saveHistory();
                fitPhoto();
              }}
            >
              Fit whole photo
            </button>
            <button
              className="text-action danger"
              type="button"
              onClick={() => {
                saveHistory();
                setPhoto(null);
                setPhotoCropOffset({ x: 0, y: 0 });
              }}
            >
              Remove photo
            </button>
          </div>
        )}
      </div>
      <div className="editor-section">
        <div className="section-label">
          <span>Recipient text</span>
          <small>Name &amp; role</small>
        </div>
        <label className="range-label identity-size-control">
          Text size{' '}
          <input
            type="range"
            min="80"
            max="135"
            value={identitySize}
            onPointerDown={saveHistory}
            onChange={(event) => setIdentitySize(Number(event.target.value))}
          />
          <output>{identitySize}%</output>
        </label>
        <div className="tool-row">
          <span>Text layout</span>
          <div
            className="pill-controls"
            role="group"
            aria-label="Recipient text layout"
          >
            {[
              ['left', 'L'],
              ['center', 'C'],
              ['right', 'R'],
            ].map(([value, label]) => (
              <button
                key={value}
                className={`format-button ${identityAlign === value ? 'selected' : ''}`}
                type="button"
                title={`Align ${value}`}
                aria-label={`Align ${value}`}
                onClick={() => {
                  saveHistory();
                  setIdentityAlign(value);
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>
      <button
        className="primary-button design-preview-button"
        type="button"
        onClick={() => router.push('/export')}
      >
        Continue to export <span>→</span>
      </button>
    </aside>
  );
}

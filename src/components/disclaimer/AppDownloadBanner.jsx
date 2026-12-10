import SectionFrame from "../SectionFrame";
import YourNeedsYourChoiceBanner from "../YourNeedsYourChoiceBanner";

/**
 * App download call-to-action used by the disclaimer page.
 *
 * Swap in real links/images without touching the layout:
 *   <AppDownloadBanner
 *     appStoreUrl="https://apps.apple.com/..."
 *     playStoreUrl="https://play.google.com/..."
 *     customerQr="/images/customer-qr.png"
 *     partnerQr="/images/worker-qr.png"
 *   />
 */
export default function AppDownloadBanner(props) {
  return (
    <SectionFrame>
      <YourNeedsYourChoiceBanner flush {...props} />
    </SectionFrame>
  );
}

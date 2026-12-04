# luigiiovino.com

Personal academic website of Luigi Iovino, in plain HTML and CSS: no build step and no framework, so GitHub Pages serves it as is. A cover page with the painting leads, through the menu, to one scrolling page with About, Research, ERC project and Teaching.

## What's in the folder

| File | What it is |
|---|---|
| `index.html` | Cover page: the painting with your name and title |
| `main.html` | About, Research, ERC project and Teaching, one after the other |
| `css/style.css` | All the styling (desktop and phone) |
| `js/main.js` | Side panel for abstracts and the ERC project, menu highlighting, reveal on scroll |
| `404.html` | "Page not found"; also forwards old Squarespace links (`/research`, `/teaching`, `/about`, `/pagecv`) to the matching section |
| `fonts/` | Computer Modern (the LaTeX font), self-hosted, SIL Open Font License |
| `images/` | Favicon, the painting, your photo, and a placeholder used if the painting is missing |
| `papers/` | Your papers and online appendices (PDF) — empty until you add them, see step 1 |
| `teaching/` | Course syllabi (PDF) — empty until you add them |
| `cv.pdf` | Your CV — add it, see step 1 |

## 1. Add your PDFs

The site links to the files below. Before uploading to GitHub, copy each file into this folder **with exactly this name** (lowercase, no spaces). The right-hand column is the name the file has in Dropbox today.

| Put it here, named | Paper | Current Dropbox name |
|---|---|---|
| `cv.pdf` | CV | `cv.pdf` |
| `papers/inflation-expectations.pdf` | The Volatility of Inflation Expectations and Interest Rates | `inflation_expectations.pdf` |
| `papers/hedging-aggregate-volatility.pdf` | Hedging and Aggregate Volatility | `hedging.pdf` |
| `papers/environmental-bias.pdf` | The Environmental Bias of Corporate Income Taxation | `emissions.pdf` |
| `papers/balance-sheet-policies.pdf` | Central Bank Balance Sheet Policies Without Rational Expectations | `IS.pdf` |
| `papers/monetary-policy-disclosure.pdf` | Optimal Monetary Policy and Disclosure… | `information_disclosure.pdf` |
| `papers/monetary-policy-disclosure-appendix.pdf` | …its online appendix | `information_disclosure_online_appendix.pdf` |
| `papers/social-insurance.pdf` | Social Insurance, Information Revelation, and Lack of Commitment | `ratchet.pdf` |
| `papers/social-insurance-appendix.pdf` | …its online appendix | `ratchet_supplementary.pdf` |
| `papers/liquidity-insurance.pdf` | Liquidity Insurance with Market Information | `liquidity insurance.pdf` |
| `papers/learning-business-cycle.pdf` | Learning over the Business Cycle: Policy Implications | `endo-information.pdf` |
| `papers/social-value-information.pdf` | Real Rigidity, Nominal Rigidity, and the Social Value of Information | `svi.pdf` |
| `papers/social-value-information-appendix.pdf` | …its online appendix | `svi_online_appendix.pdf` |
| `teaching/macroeconomics-iv-syllabus.pdf` | Ph.D. Macroeconomics IV syllabus | `Syllabus_macro.pdf` |
| `teaching/financial-macroeconomics-syllabus.pdf` | Ph.D. Financial Macroeconomics syllabus | `Syllabus.pdf` |

The Environmental Bias online appendix and all "Journal version" links point to the journals' websites, so they need no file.

**Everything in the repository is public, including earlier versions of a file** (GitHub keeps the history). Only upload versions you are happy to have public. For published papers, check that the journal allows posting the version you upload; many allow your accepted manuscript but not their typeset PDF.

## 2. Images

- **Photo:** `images/photo.webp`, a black-and-white cutout with a transparent background. To change it, replace the file and keep the name.
- **Painting:** the Miró is `images/painting.jpg`. The current file is 800 px wide, which looks slightly soft on large high-resolution screens; a scan about 1,800 px wide or more will be sharper. Replace the file keeping the same name. The caption is in `index.html`; search for `figcaption`. If the file is ever missing, an abstract placeholder (`images/hero-fallback.svg`) shows instead.

## 3. Put the site on GitHub

1. Create a new **public** repository. If you name it `YOUR-USERNAME.github.io`, the site will live at `https://YOUR-USERNAME.github.io`.
2. In the empty repository, click **Add file → Upload files**, drag in everything in this folder, PDFs included (keep the folder structure), and click **Commit changes**.
3. Go to **Settings → Pages**. Under "Build and deployment", choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
4. After a minute or two the site is live at the address shown on that page.

## 4. Use www.luigiiovino.com

1. In **Settings → Pages → Custom domain**, type `www.luigiiovino.com` and click **Save**.
2. At the company that manages the domain's DNS (if you bought it through Squarespace, that's Squarespace Domains), replace the records that point to Squarespace with:

   | Type | Host | Value |
   |---|---|---|
   | CNAME | `www` | `YOUR-USERNAME.github.io` |
   | A | `@` | `185.199.108.153` |
   | A | `@` | `185.199.109.153` |
   | A | `@` | `185.199.110.153` |
   | A | `@` | `185.199.111.153` |

3. Wait for DNS to update (minutes to a few hours), then tick **Enforce HTTPS** in Settings → Pages.
4. Only after the new site works, cancel the Squarespace *website* plan. Keep the *domain* registration.

GitHub's guide: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site

## Editing the site

You can edit `main.html` (and `index.html`) directly on github.com (open it, click the pencil icon, then **Commit changes**). The site updates within a minute or two.

**Update a PDF (new draft, new CV).** On github.com, open the folder (`papers`, `teaching`, or the main page for `cv.pdf`), click **Add file → Upload files**, drop in the new file **with the same name**, and click **Commit changes**. It replaces the old one and every link keeps working. (Browsers sometimes show the old copy for a few minutes; a refresh fixes it.)

**Add a paper.** Upload its PDF to `papers/` (lowercase, no spaces, e.g. `papers/new-paper.pdf`). Then in `main.html`, copy one `<article class="paper"> … </article>` block, paste it where it belongs, and edit it:
- The **Paper** link: `<a href="papers/new-paper.pdf">Paper</a>`.
- `id`: a short name with no spaces. `www.luigiiovino.com/main.html#that-name` opens the page with that paper's panel showing.
- `data-kind`: the small label at the top of the panel, e.g. `Working paper` or `Journal of Political Economy, 2027`.
- The abstract inside `<div class="paper-more">` appears in the side panel. A paper with no `paper-more` block is not clickable.

**Move a paper from Working papers to Publications.** Cut its block, paste it under Publications, change `data-kind`, and replace the date line with the reference, e.g.
`<p class="paper-venue"><em>American Economic Review</em>, 2027, <span class="nb">117(1): 1–40</span></p>`
(the `nb` span keeps volume and pages on one line).

**ERC project.** The blue section is in `main.html` under `ERC PROJECT`; the text of its side panel is in the `<div class="panel-source" id="gem-details">` just below it.

**CV.** The site links to `cv.pdf` in the main folder; to update it, upload a new `cv.pdf` as above. Its address is `www.luigiiovino.com/cv.pdf`, and the old Squarespace address `/pagecv` forwards there.

## Preview on your computer

Double-click `index.html` to open it in a browser. The Paper links work once the PDFs are in place (step 1).

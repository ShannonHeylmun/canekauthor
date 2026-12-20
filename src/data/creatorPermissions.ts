// Formal Additional Creator Permissions policy.
// Source: Creator Permissions — Webpage and Book Language (Dec 20, 2026 draft).
// Keep operative text in sync with the book appendix.

export type PolicyBlock = { type: 'paragraph' | 'bullet'; text: string };
export type PolicySection = { title: string; blocks: PolicyBlock[] };

export const creatorPermissionsVersion = 'Version 1.0, effective [launch date]';

export const creatorPermissionsPolicy: PolicySection[] = [
  {
    "title": "1. What this is, and what it adds to",
    "blocks": [
      {
        "type": "paragraph",
        "text": "I am Canek Acosta, the author of Discovering Wonder (Book 1) — in this policy, “the Book.” I have released Book 1 under the Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International license (CC BY-NC-ND 4.0). That license lets you copy and share the complete Book, unchanged and for noncommercial purposes, as long as you give appropriate credit, link to the license, and indicate if you made changes (which, under NoDerivatives, you may not share)."
      },
      {
        "type": "paragraph",
        "text": "These Additional Creator Permissions sit alongside that license. They give creators permission to do some things the CC license would otherwise prevent — mainly making and sharing fan work, posting short excerpts and a designated sample chapter, and keeping ordinary advertising and platform revenue when they do. They are expanding permissions only. Nothing here takes away, narrows, or conditions any right the CC license, fair use, or another applicable legal exception or limitation already gives you. If there is ever a conflict between these permissions and the CC license, whichever gives you the broader right to do the thing in question applies to that use."
      },
      {
        "type": "paragraph",
        "text": "These permissions apply to Book 1 only. They do not apply to any sequel, prequel, companion volume, or other work of mine, whether published or unpublished, except where I say so in a separate written permission. They are worldwide, non-exclusive, and royalty-free. You do not need an account, registration, approval, or report to rely on them, and there is no click-through acceptance. By making a use that only these permissions allow, you accept the conditions that apply to that use; uses the CC license or the law already allows need no acceptance of anything here."
      }
    ]
  },
  {
    "title": "2. Words I use in this policy",
    "blocks": [
      {
        "type": "bullet",
        "text": "“Free edition” means the edition of Book 1 I make available without charge at canekauthor.com/read, and any identical copy shared under the CC license."
      },
      {
        "type": "bullet",
        "text": "“Creator” or “licensee” means a person or entity relying on these permissions, including accounts and channels that person or entity controls."
      },
      {
        "type": "bullet",
        "text": "“Fan work” means an original work you create that is inspired by or refers to the Book — for example fan art, memes, cosplay, edits, quote graphics, reviews, discussion, podcasts, video essays, and standalone fan fiction, comics, skits, short video, or audio drama within the limits in section 4."
      },
      {
        "type": "bullet",
        "text": "“Verbatim excerpt” means a passage of the Book's text reproduced word for word, in any format, including text, narration, captions, and synchronized read-along display. Short quotations used for bona fide review or commentary are treated as described in section 5."
      },
      {
        "type": "bullet",
        "text": "“Designated sample” means Chapter 1 of Book 1, together with the Prologue only if the combined narration runs under about 30 minutes; otherwise Chapter 1 alone."
      },
      {
        "type": "bullet",
        "text": "“Connected arc” means fan storytelling that is linked by plot, continuity, or sequence — for example chapters of one fan story, episodes of one fan series, or parts presented as a continuing whole."
      },
      {
        "type": "bullet",
        "text": "“Monetized platform revenue” means advertising revenue, revenue-share, and similar platform payments you receive because permitted work is posted on an ad-supported or monetized platform."
      },
      {
        "type": "bullet",
        "text": "“Unofficial” means not created, approved, sponsored, or endorsed by me. Fan work is unofficial unless I say otherwise in writing."
      }
    ]
  },
  {
    "title": "3. Share the book itself, freely",
    "blocks": [
      {
        "type": "paragraph",
        "text": "Share it with anyone. You may copy and redistribute the complete Book 1, unchanged, for noncommercial purposes, under CC BY-NC-ND 4.0 — send the file to a friend, post the free edition where sharing is welcome, or hand a print copy on. Please keep the copyright and license notices with it, credit me as Canek Acosta, and link to canekauthor.com/read where practical so the next reader can find the free edition and these permissions."
      },
      {
        "type": "paragraph",
        "text": "Sharing the whole Book is different from excerpting or adapting it. Whole-book sharing is governed by the CC license; excerpts, fan work, and audio are governed by sections 4–7 below. Nothing in these permissions authorizes selling copies of the Book, charging for access to it, or presenting an altered text as the Book."
      }
    ]
  },
  {
    "title": "4. Fan work: make things, without an aggregate cap",
    "blocks": [
      {
        "type": "paragraph",
        "text": "You may create and share fan work, and you may keep doing so. There is no aggregate cap on the number of fan works, posts, videos, or discussions you make, and no cap on interpretation or engagement as such. A creator who makes fifty pieces about the Book is welcome; that is the point."
      },
      {
        "type": "paragraph",
        "text": "Standalone fan storytelling is permitted within these per-piece limits: fan fiction up to 2,500 words per standalone piece; comics up to 20 pages per standalone piece; and skits, short video, or audio drama up to 10 minutes per standalone piece. Independent one-off scenes, images, and pieces may continue indefinitely."
      },
      {
        "type": "paragraph",
        "text": "A connected arc may run up to 10,000 words, 60 comic pages, or 30 minutes in total. Beyond that, storytelling must stop or receive separate written permission. You may not, under these permissions, create or share a sequel, prequel, or continuation of the Book's story; a retelling or adaptation of the story as a whole; an alternate ending presented as a continuation; a resolution of the central story; or a serialized season or continuing plot beyond the connected-arc limit. Standalone scenes that do not retell, continue, or resolve the story remain permitted."
      },
      {
        "type": "paragraph",
        "text": "Reviews, criticism, discussion, podcasts, video essays, and other commentary about the Book — including discussion of its ending — are permitted without the storytelling caps above. Commentary may quote the Book as described in section 5. Nothing here limits what fair use or another legal exception already allows."
      }
    ]
  },
  {
    "title": "5. Verbatim excerpts: bounded, with an aggregate limit",
    "blocks": [
      {
        "type": "paragraph",
        "text": "Apart from the designated sample in section 6, you may share verbatim excerpts of up to 750 words or five minutes per piece, in text, audio, video, or read-along form, subject to an aggregate limit of 5,000 words or about 35 minutes per licensee beyond the designated sample. The aggregate counts across all accounts, channels, platforms, and formats you control, and across collaborators acting together with you; splitting excerpts among accounts, entities, or collaborators to evade the limit does not work and is not permitted."
      },
      {
        "type": "paragraph",
        "text": "You may not publish any complete chapter other than the designated sample, consecutive passages that together amount to a longer continuous excerpt, or a coordinated series of excerpts intended to reconstruct, cover, or substitute for the Book. The aggregate limit is a safe-harbor boundary for standalone republication, narration, and read-along use; it is not a reporting regime, and you do not need to register or report your excerpts."
      },
      {
        "type": "paragraph",
        "text": "Quotation for bona fide review, criticism, scholarship, or commentary does not consume the aggregate merely because it quotes passages for that purpose. A piece that is in substance standalone republication or narration, with commentary added around it, counts toward the aggregate to the extent of the verbatim material."
      }
    ]
  },
  {
    "title": "6. Audio and read-along: the Chapter 1 sample, and short clips",
    "blocks": [
      {
        "type": "paragraph",
        "text": "“Audio” means a spoken recording of the Book's text. “Read-along” means audio synchronized with displayed text, highlighting, page images, or captions so a listener can follow the words as they are read. They are related but distinct uses, and a permission for one is not automatically a permission for the other beyond what this section states."
      },
      {
        "type": "paragraph",
        "text": "You may share the designated sample — Chapter 1, plus the Prologue only if the combined narration stays under about 30 minutes — without limit on the number of times or places you share it, subject to the conditions in section 9. You may redistribute my official sample recording if I publish one, and you may also make, share, and monetize your own unofficial audio or read-along recording of the designated sample. Please label your own recording unofficial so listeners do not mistake it for an official edition."
      },
      {
        "type": "paragraph",
        "text": "Beyond the designated sample, audio and read-along excerpts follow section 5: up to 750 words or five minutes per piece, within the 5,000-word / about-35-minute aggregate, with no other complete chapter, no consecutive passages, and no series that reconstructs or covers the Book. The full audiobook and the full read-along are reserved. These permissions do not authorize recording, narrating, or synchronizing the Book as a whole, or in a sequence that amounts to the whole, whether in one release or many."
      }
    ]
  },
  {
    "title": "7. Translation is reserved; original scenes in another language are not translation",
    "blocks": [
      {
        "type": "paragraph",
        "text": "Translation of the Book is reserved and requires separate written permission. That includes a full or partial translation, and translated excerpts beyond ordinary quotation or what fair use or another legal exception already allows. These permissions do not authorize translating the designated sample or any excerpt into another language."
      },
      {
        "type": "paragraph",
        "text": "An original fan scene written by you in another language is not a translation of the Book, provided it stays within the fan-work limits in section 4, does not translate passages of the Book, and does not retell the story. Commentary, reviews, and discussion about the Book in any language are likewise permitted."
      }
    ]
  },
  {
    "title": "8. Accessibility, classrooms, libraries, book clubs, and archives",
    "blocks": [
      {
        "type": "paragraph",
        "text": "Accessibility conversions are permitted: captions and transcripts of permitted audio and video, text-to-speech and other assistive-technology use, DAISY and other accessible-format copies, large print, braille, and audio description, in each case for readers who need that format and on a noncommercial, free-access basis. Assistive technology reading the Book aloud to its user is not a published audiobook and is not restricted by section 6."
      },
      {
        "type": "paragraph",
        "text": "Teachers, librarians, book-club organizers, and archivists may use the Book and permitted excerpts noncommercially in classrooms, library programs and collections, book-club discussion, and archival preservation, with credit and, where practical, a link or reference to the free edition. Whole-book sharing in those settings follows the CC license. These uses do not authorize charging for the Book itself, beyond ordinary cost recovery for a program or copy where the CC license and applicable law allow it."
      }
    ]
  },
  {
    "title": "9. Conditions that apply to every permitted use",
    "blocks": [
      {
        "type": "bullet",
        "text": "Credit me as the author — “Discovering Wonder by Canek Acosta” — in a way reasonable to the medium, and link to canekauthor.com/read or canekauthor.com/license where practical."
      },
      {
        "type": "bullet",
        "text": "Label fan work unofficial, and do not state or imply that I created, approved, sponsored, endorsed, or am affiliated with your work, your channel, or any product or service. A truthful statement that your work is fan work based on the Book is fine; an endorsement claim is not."
      },
      {
        "type": "bullet",
        "text": "Keep access free. Do not charge for access to permitted work, put it behind a paywall, or sell copies of it, as further described in section 10."
      },
      {
        "type": "bullet",
        "text": "Do not sell copies of the Book, merchandise, or access to the Book or to permitted work, and do not use the Book, its title, or its cover to sell unrelated goods or services."
      },
      {
        "type": "bullet",
        "text": "You may use the Book's title and cover image to identify, discuss, review, or promote permitted work and the free edition. That identification use is not a trademark license: no trademark rights are granted, and you may not use my name, the title, or the cover as a brand, logo, or source identifier for your own goods or services."
      },
      {
        "type": "bullet",
        "text": "Comply with applicable law and with the terms of any platform you post on. These permissions do not authorize violating platform rules or law, and you must not grant a platform or anyone else rights in the Book beyond the rights you actually hold."
      }
    ]
  },
  {
    "title": "10. Money: what monetization is allowed, and what is not",
    "blocks": [
      {
        "type": "paragraph",
        "text": "You may post permitted work on ad-supported or monetized platforms and keep the advertising and platform revenue. Receiving monetized platform revenue for permitted work does not, by itself, breach the NonCommercial condition of the CC license, and no royalty is owed to me for it."
      },
      {
        "type": "paragraph",
        "text": "Voluntary tips and general channel or creator support are allowed, provided access to the permitted work remains free and the payment is not for the work, for access to it, or for a copy of it. Support must be genuinely optional: a tip jar beside free work is fine; a paywall, paid download, paid early access to permitted work, or a bundle in which permitted work is part of what is sold is not."
      },
      {
        "type": "paragraph",
        "text": "Not permitted without separate written permission: sponsorships or advertising that state or imply my endorsement; paid commissions to create fan work or excerpts; selling fan work, prints, or merchandise; paywalled or paid access; paid downloads; and bundling permitted work with paid goods or services. Do not state or imply that proceeds from your work go to me or to any charity, or that buying or supporting your work supports the Book's charitable giving, unless that is true and separately agreed with me in writing."
      }
    ]
  },
  {
    "title": "11. Your work is yours; third-party rights are your responsibility",
    "blocks": [
      {
        "type": "paragraph",
        "text": "You own the original contributions you create. I claim no ownership in your original material merely because it is fan work or because it refers to the Book, and these permissions do not assign your rights to me. Equally, your fan work does not give you ownership of the Book, its text, characters, or other material of mine beyond the permissions stated here."
      },
      {
        "type": "paragraph",
        "text": "You are responsible for the rights in your own work: music, images, fonts, footage, performances, and any other third-party material you include must be yours to use. These permissions cover only rights I hold in Book 1; they do not clear anyone else's rights, and they do not authorize infringing anyone else's work."
      },
      {
        "type": "paragraph",
        "text": "I may link to, embed, or share permitted fan work, with credit to you, to point readers to what creators are making. I will not sell your work, use it commercially, or alter it beyond formatting, cropping for display, or excerpting for a preview, without your separate permission. If you would rather I not share a particular piece, tell me at [permissions email] and I will take the share down."
      }
    ]
  },
  {
    "title": "12. Illustrations, cover art, and share materials",
    "blocks": [
      {
        "type": "paragraph",
        "text": "The black-and-white illustrations in the Book are from Charles Wiener, Pérou et Bolivie (Paris: Hachette, 1880), and are in the public domain. Some images have been cropped or resized. The CC license and these permissions apply to the Book's text and other original material, not to the public-domain illustrations, which you may use as the public domain allows. Please credit Wiener and the 1880 edition when you reuse them, and do not present a materially altered image as an unaltered original."
      },
      {
        "type": "paragraph",
        "text": "Cover art is not public domain merely because the illustrations are. You may use the cover image as described in section 9 to identify, discuss, or promote permitted work and the free edition; merchandise and other commercial uses of the cover require separate written permission. If I publish a share kit or discussion guide for the Book, those materials are licensed under CC BY 4.0 unless the materials themselves state otherwise, so you may reuse and adapt them with credit."
      }
    ]
  },
  {
    "title": "13. Tools, including AI tools",
    "blocks": [
      {
        "type": "paragraph",
        "text": "The limits in this policy apply the same way whatever tools you use to make permitted work. Using a tool — including an AI tool — does not expand any limit, cap, or permission here, and output that exceeds a limit is not permitted merely because a tool produced it."
      },
      {
        "type": "paragraph",
        "text": "Do not clone, imitate, or present a synthetic version of my voice or of any official narrator's voice, and do not create audio or video that impersonates me or suggests I said or endorsed something I did not. These permissions make no grant of rights to train any model or system on the Book, and they impose no additional restrictive layer beyond the CC license and applicable law: uses outside the CC license and these permissions remain governed by the CC terms and the law."
      }
    ]
  },
  {
    "title": "14. Reserved rights and separate permission",
    "blocks": [
      {
        "type": "paragraph",
        "text": "Except as the CC license, these permissions, fair use, or another legal exception allows, all rights in Book 1 are reserved. Reserved uses include: translation; the full audiobook and full read-along; film, television, stage, game, and other whole-story adaptation; sequels, prequels, and continuations; commercial editions and commercial distribution; merchandise; paywalled or paid access; and any use of Books 2–3 or other works of mine."
      },
      {
        "type": "paragraph",
        "text": "If you want to do something reserved — or something bigger than these permissions allow — ask. Separate written permission and commercial licensing inquiries go to [permissions email]. A permission is effective only if I give it in writing for the specific use; silence, a social-media interaction, or permission for a different use is not permission."
      }
    ]
  },
  {
    "title": "15. Please don't spoil the discovery (a request, not a condition)",
    "blocks": [
      {
        "type": "paragraph",
        "text": "Talk about the Book as much as you like, including the ending. I only ask that you label major spoilers clearly, and keep major reveals out of titles, thumbnails, previews, quote graphics, and opening hooks, so new readers can discover the Wonder, the ending, and the epilogue for themselves."
      },
      {
        "type": "paragraph",
        "text": "This section is a community request. It is not a condition of any permission, it does not limit criticism or discussion, and ignoring it is not a breach of this policy."
      }
    ]
  },
  {
    "title": "16. Version, term, and reliance",
    "blocks": [
      {
        "type": "paragraph",
        "text": "This is Version 1.0 of these Additional Creator Permissions, effective [launch date], published at canekauthor.com/creator-permissions. Future versions may expand these permissions. A future version will not revoke permission for a compliant work already made in reliance on the version in effect when the work was made, and nothing in any version revokes or narrows rights granted under CC BY-NC-ND 4.0, which are governed by that license's own terms."
      },
      {
        "type": "paragraph",
        "text": "If you made a compliant work under an earlier version, you may keep sharing that work on the terms under which you made it. New work, and new uses of existing work beyond what the earlier version allowed, follow the version then in effect."
      }
    ]
  },
  {
    "title": "17. If something goes wrong: notice, cure, and proportionate consequences",
    "blocks": [
      {
        "type": "paragraph",
        "text": "If you materially fail to comply with a condition of these permissions, the additional permissions — not your CC license rights, and not rights the law gives you — may be terminated as to the noncompliant use if the failure is not cured within a reasonable time after I or someone acting for me gives you notice describing it. Where a cure is straightforward — adding credit or an unofficial label, removing a paywall, trimming an excerpt, taking down a reserved use — curing it restores the permission for the cured use going forward."
      },
      {
        "type": "paragraph",
        "text": "Termination, if it happens, is proportionate: it reaches the noncompliant use, not unrelated compliant work you have made. These permissions set no liquidated damages and no automatic penalty. I reserve remedies available under the CC license and applicable law for uses outside every permission that applies to them, and you reserve every defense and exception the law gives you."
      }
    ]
  },
  {
    "title": "18. General terms",
    "blocks": [
      {
        "type": "paragraph",
        "text": "I provide the Book and these permissions without warranties of any kind, express or implied, to the extent permitted by law, and I have no obligation to provide support, updates, or a particular edition. To the extent permitted by law, I am not liable for damages arising from your use of the Book or reliance on these permissions; nothing here limits liability that cannot be limited under applicable law."
      },
      {
        "type": "paragraph",
        "text": "If any provision of these permissions is held unenforceable, the remaining provisions continue in effect, and the unenforceable provision is to be read as narrowly as needed to make it enforceable or, if that is not possible, severed. Headings are for readability and do not limit the text. “Including” means “including without limitation.” These permissions, together with the CC license, are the complete statement of the permissions I grant for Book 1 as of the effective date; separate written permissions, if any, stand on their own terms."
      },
      {
        "type": "paragraph",
        "text": "Governing law: [to be confirmed before publication]. Questions about these permissions, and requests for separate written permission, go to [permissions email]. The current version of this policy is at canekauthor.com/creator-permissions, and the free edition is at canekauthor.com/read."
      }
    ]
  }
];

import { AnalysisResult, ScamAnalysisResult, HistoryItem, ForensicReport } from '../types';

export const SAMPLE_ANALYSIS_PRESETS: Record<string, AnalysisResult> = {
  'deepfake-face': {
    id: 'DEC-8921-IMG',
    filename: 'executive_portrait_sample_hd.jpg',
    fileSize: '3.4 MB',
    timestamp: '2026-11-12 10:42:18 UTC',
    mediaType: 'image',
    verdict: 'SYNTHETIC_GENERATED',
    authenticityScore: 12,
    detectionConfidence: 97.4,
    riskLevel: 'critical',
    primaryHypothesis: 'Diffusion-based synthetic generation with latent blending inconsistencies.',
    explainableSummary: 'High-confidence AI generation indicators detected. Spatial frequency analysis reveals typical 2D Fourier checkerboard artifacts characteristic of diffusion upscalers. Corneal specular reflections in the left and right eyes do not conform to an identical 3D environmental light source. Micro-pore epidermal structure shows abnormal Gaussian smoothing around jawline and auricular perimeter.',
    modalityFindings: [
      {
        id: 'f-1',
        category: 'Corneal Specular Reflection',
        status: 'flagged',
        finding: 'Inconsistent dual-eye light point convergence',
        metric: 'Raytrace Variance: 4.82 rad (norm < 0.3)',
        score: 96,
        detail: 'The highlighted highlights in the left pupil reflect a rectangular window, whereas the right pupil shows an omnidirectional softbox light. Physically impossible in natural photography.'
      },
      {
        id: 'f-2',
        category: 'FFT Frequency Artifacts',
        status: 'flagged',
        finding: 'High-frequency periodicity detected in residual spectrum',
        metric: 'Spectral Anomaly Index: 89.1%',
        score: 93,
        detail: 'FFT (Fast Fourier Transform) power spectral density highlights regular grid lattice artifacts characteristic of transposed convolution neural network decoders.'
      },
      {
        id: 'f-3',
        category: 'Sensor PRNU Fingerprint',
        status: 'flagged',
        finding: 'Absence of camera hardware sensor noise pattern',
        metric: 'PRNU Correlation: 0.02 (Threshold: 0.55)',
        score: 98,
        detail: 'Photo Response Non-Uniformity (PRNU) is missing. All digital cameras leave an organic silicon fingerprint; this image is purely synthetic.'
      },
      {
        id: 'f-4',
        category: 'Facial Landmark Boundary',
        status: 'flagged',
        finding: 'Synthetic blending blur along outer ear cartilage and hairline',
        metric: 'Boundary Gradient: 0.18 px (Unnatural)',
        score: 87,
        detail: 'Edge transition between hair follicles and background exhibits residual latent masking gradients.'
      }
    ],
    artifacts: [
      { label: 'Color Channel Disparity', value: '4.8x baseline', anomaly: true, type: 'spatial' },
      { label: 'Nyquist Limit Checkerboard', value: 'Detected (0.42 kHz)', anomaly: true, type: 'frequency' },
      { label: 'EXIF Integrity', value: 'Stripped / Generic Canvas', anomaly: true, type: 'metadata' },
      { label: 'Micro-vascular Pulses (rPPG)', value: 'No physiological signal', anomaly: true, type: 'biometric' }
    ],
    recommendedActions: [
      'Flag media as synthetic across digital custody systems.',
      'Reject identity verification and request live interactive liveness video verification.',
      'Archive forensic SHA-256 signature into enterprise threat intelligence logs.'
    ],
    inspectionZones: [
      { x: 38, y: 32, width: 24, height: 16, label: 'Eye Reflection Inconsistency', score: 98 },
      { x: 26, y: 64, width: 48, height: 22, label: 'Epidermal Diffusion Smoothness', score: 91 },
      { x: 74, y: 38, width: 18, height: 26, label: 'Auricular Blur Boundary', score: 86 }
    ]
  },

  'authentic-portrait': {
    id: 'DEC-5104-IMG',
    filename: 'field_journalist_raw_shot.png',
    fileSize: '6.8 MB',
    timestamp: '2026-11-12 09:14:02 UTC',
    mediaType: 'image',
    verdict: 'AUTHENTIC_VERIFIED',
    authenticityScore: 94,
    detectionConfidence: 98.1,
    riskLevel: 'low',
    primaryHypothesis: 'Authentic camera capture with verified physical optical properties.',
    explainableSummary: 'High-integrity biological and optical characteristics verified. Sensor PRNU matches standard CMOS camera silicon noise signatures. Micro-vascular pulse (rPPG) signals in facial capillary beds show organic cardiac rhythm synchronization (72 bpm). Specular reflections in pupils match 3D physical ambient illumination vectors.',
    modalityFindings: [
      {
        id: 'fa-1',
        category: 'Optical Lens Physics',
        status: 'clean',
        finding: 'Natural chromatic aberration and depth of field consistent with f/1.8 lens',
        metric: 'Optical Dispersion: Match 99.1%',
        score: 4,
        detail: 'Consistent focal plane transitions, natural geometric bokeh, and organic corner vignetting.'
      },
      {
        id: 'fa-2',
        category: 'Sensor PRNU',
        status: 'clean',
        finding: 'Verified physical sensor pattern noise',
        metric: 'Correlation Coefficient: 0.88',
        score: 2,
        detail: 'Consistent photo-response non-uniformity detected across RGB color channels.'
      },
      {
        id: 'fa-3',
        category: 'rPPG Blood Flow Signal',
        status: 'clean',
        finding: 'Detectable biological pulse oscillation in forehead and cheeks',
        metric: 'Cardio R-Peak: 72.4 BPM',
        score: 5,
        detail: 'Remote photoplethysmography reveals cyclic hemoglobin absorption changes conforming to human biological cardiovascular rhythms.'
      }
    ],
    artifacts: [
      { label: 'Hardware Sensor Hash', value: 'CMOS-Sony-IMX-Match', anomaly: false, type: 'spatial' },
      { label: 'Spectral Continuity', value: 'Organic White Noise', anomaly: false, type: 'frequency' },
      { label: 'EXIF Timestamp Chain', value: 'Valid Cryptographic Sequence', anomaly: false, type: 'metadata' },
      { label: 'Skin Micro-Texture', value: 'Natural Pores & Follicles', anomaly: false, type: 'biometric' }
    ],
    recommendedActions: [
      'Mark as authentic and compliant with C2PA provenance standards.',
      'No adversarial digital deception mitigations needed.'
    ]
  },

  'synthetic-voice': {
    id: 'DEC-7440-AUD',
    filename: 'executive_urgent_voicemail.wav',
    fileSize: '1.2 MB',
    timestamp: '2026-11-12 11:02:44 UTC',
    mediaType: 'audio',
    verdict: 'VOICE_CLONE_DETECTED',
    authenticityScore: 8,
    detectionConfidence: 96.8,
    riskLevel: 'critical',
    primaryHypothesis: 'Neural vocoder voice clone generated using cross-entropy zero-shot speech synthesis.',
    explainableSummary: 'Synthetic speech indicators strongly detected. The recording exhibits unnatural temporal micro-pitch stability (jitter < 0.001%) in sustained vowel formants, lacking natural biological vocal cord micro-tremors. Spectral spectrogram reveals phase discontinuation at phoneme transitions and missing respiratory acoustic inhalations.',
    modalityFindings: [
      {
        id: 'aud-1',
        category: 'Pitch Jitter & Shimmer',
        status: 'flagged',
        finding: 'Unnatural pitch micro-stability indicative of neural vocoders',
        metric: 'Acoustic Jitter: 0.002% (Human norm: 0.5-1.2%)',
        score: 97,
        detail: 'Biological human laryngeal muscles have inherent micro-variations. The waveform shows algorithmic pitch lock.'
      },
      {
        id: 'aud-2',
        category: 'Formant Dispersion',
        status: 'flagged',
        finding: 'F1/F2 resonant frequencies exhibit sharp spectral step artifacts',
        metric: 'Discontinuity Index: 88.6',
        score: 94,
        detail: 'Abrupt phase jumps between consonants and diphthongs, typical of chunked autoregressive speech generation.'
      },
      {
        id: 'aud-3',
        category: 'Breath & Biometric Acoustics',
        status: 'flagged',
        finding: 'Absence of natural aerodynamic vocal tract airflow',
        metric: 'Respiratory Inhalation Signature: Absent',
        score: 91,
        detail: 'Synthetic audio pipeline failed to simulate natural lung air depletion and subconscious micro-breaths before complex consonant clusters.'
      }
    ],
    artifacts: [
      { label: 'Vocoder Harmonic Cutoff', value: '16.0 kHz sharp ceiling', anomaly: true, type: 'frequency' },
      { label: 'Synthetic Phonation Latency', value: 'Zero onset variation', anomaly: true, type: 'temporal' },
      { label: 'Signal-to-Reverb Ratio', value: 'Direct neural export (Dry)', anomaly: true, type: 'spatial' }
    ],
    recommendedActions: [
      'Halt any financial transaction or wire authorization requested via this audio.',
      'Initiate multi-factor secondary out-of-band verification.',
      'Submit audio hash to National Voice Fraud Registry.'
    ]
  },

  'manipulated-video': {
    id: 'DEC-3392-VID',
    filename: 'press_briefing_statement_snippet.mp4',
    fileSize: '14.8 MB',
    timestamp: '2026-11-12 08:33:11 UTC',
    mediaType: 'video',
    verdict: 'TEMPORAL_MANIPULATION',
    authenticityScore: 24,
    detectionConfidence: 94.2,
    riskLevel: 'high',
    primaryHypothesis: 'Targeted Deepfake face-swap with temporal frame warping in frames 42-118.',
    explainableSummary: 'Temporal and frame-to-frame inconsistencies detected in facial alignment. While individual keyframes show high visual realism, inter-frame optical flow analysis reveals warping jitter around the mandible and neck collar line. Eye blink frequency is physically irregular (single blink in 22 seconds), and lip sync phoneme timing lags acoustic speech track by 140ms.',
    modalityFindings: [
      {
        id: 'vid-1',
        category: 'Temporal Frame Continuity',
        status: 'flagged',
        finding: 'Optical flow vectors fluctuate sharply on facial mask contour',
        metric: 'Inter-frame MSE: 3.42 (Threshold: 0.8)',
        score: 92,
        detail: 'Significant motion vector variance between facial bounding mesh and background posture between frames 42 and 118.'
      },
      {
        id: 'vid-2',
        category: 'Audio-Visual Lip Sync (AV-Sync)',
        status: 'flagged',
        finding: 'Viseme to phoneme temporal alignment mismatch',
        metric: 'AV Offset: +140ms (High Desync)',
        score: 89,
        detail: 'Mouth shape closures (/m/, /p/, /b/) do not coincide with corresponding bilabial acoustic peaks in the audio stream.'
      },
      {
        id: 'vid-3',
        category: 'Spontaneous Eye Blink Dynamics',
        status: 'flagged',
        finding: 'Inorganic spontaneous blink frequency and incomplete eyelid closures',
        metric: 'Blink Rate: 2.7 / min (Normal: 15-20 / min)',
        score: 86,
        detail: 'Observed eye movements lack natural micro-saccades and natural blink kinematics.'
      }
    ],
    artifacts: [
      { label: 'Boundary Blend Warp', value: 'Detected in 76 consecutive frames', anomaly: true, type: 'temporal' },
      { label: '3D Head Pose Matrix', value: 'Discontinuity at Euler Pitch 14°', anomaly: true, type: 'spatial' },
      { label: 'Compression Artifact Residue', value: 'Double MPEG compression footprint', anomaly: true, type: 'metadata' }
    ],
    recommendedActions: [
      'Quarantine video and do not broadcast or republish as authentic.',
      'Conduct frame-by-frame forensic metadata decomposition.',
      'Escalate to trust and safety forensic response team.'
    ]
  }
};

export const SAMPLE_SCAM_PRESETS: Record<string, ScamAnalysisResult> = {
  'sms-bank-alert': {
    id: 'SCAM-2910-SMS',
    channel: 'sms',
    targetEntity: 'Banking Customer',
    timestamp: '2026-11-12 10:15:30 UTC',
    inputText: 'Chase Bank ALERT: A transaction of $2,840.00 at Apple Store Online was just initiated. If this was NOT you, immediately visit https://chase-security-verify92.com/auth to cancel and protect your account funds.',
    riskScore: 98,
    riskLevel: 'critical',
    verdict: 'CRITICAL PHISHING & FINANCIAL COERCION',
    summary: 'High-severity banking impersonation smishing attempt utilizing synthetic fear cues, urgent financial loss pressure, and a typosquatted credential harvesting landing domain.',
    detectedTriggers: [
      {
        phrase: 'Chase Bank ALERT:',
        tactic: 'Brand Impersonation & Authority Spoofing',
        severity: 'high',
        explanation: 'Falsely claims institutional authority from a Tier-1 financial institution without sender shortcode authentication.'
      },
      {
        phrase: 'transaction of $2,840.00',
        tactic: 'Manufactured Financial Loss Anxiety',
        severity: 'high',
        explanation: 'Uses a high dollar amount to incite immediate panic and bypass rational decision-making.'
      },
      {
        phrase: 'immediately visit',
        tactic: 'Artificial Urgency & Time Compression',
        severity: 'high',
        explanation: 'Pressures target into acting before verifying through official banking mobile app.'
      },
      {
        phrase: 'https://chase-security-verify92.com/auth',
        tactic: 'Typosquatted Credential Harvester',
        severity: 'high',
        explanation: 'Malicious domain registered 3 days ago. Mimics legitimate bank URL to capture login credentials and 2FA tokens.'
      }
    ],
    urgencyLevel: 'Aggressive / Coercive',
    impersonationTarget: 'Chase Bank / JP Morgan',
    domainAnalysis: {
      domain: 'chase-security-verify92.com',
      registeredDaysAgo: 3,
      typosquattingTarget: 'chase.com',
      sslStatus: 'Free Let\'s Encrypt certificate (Common in phishing kits)',
      reputationScore: 4 // out of 100
    },
    safetyActions: [
      'DO NOT click the embedded link or enter login credentials.',
      'Never reply "STOP" or call any phone number provided in the SMS.',
      'Log into the official Chase banking app directly from your phone.',
      'Forward SMS to 7726 (SPAM) to report to mobile telecommunications carrier.'
    ]
  },

  'email-ceo-wire': {
    id: 'SCAM-4819-EML',
    channel: 'email',
    targetEntity: 'Finance Controller',
    timestamp: '2026-11-12 09:30:12 UTC',
    inputText: 'Subject: Urgent & Strictly Confidential: Acquisition Deposit\n\nHi Mark,\n\nI am currently in an all-day executive board session and unable to take phone calls. We are finalizing the confidential acquisition of Project Apex today. I need you to immediately execute an initial earnest wire transfer of $185,000 to our external escrow partner before 2:00 PM EST.\n\nWire instructions are attached. Please confirm once sent so I can notify legal.\n\nBest,\nDavid Sterling\nChief Executive Officer',
    riskScore: 94,
    riskLevel: 'critical',
    verdict: 'BUSINESS EMAIL COMPROMISE (BEC) / CEO FRAUD',
    summary: 'Classic Business Email Compromise pattern. Combines executive authority impersonation, explicit instructions prohibiting verbal confirmation ("unable to take phone calls"), strict urgency ("before 2:00 PM"), and confidentiality pretexts to circumvent standard invoice sign-off controls.',
    detectedTriggers: [
      {
        phrase: 'Strictly Confidential: Acquisition Deposit',
        tactic: 'Secrecy Pretexting',
        severity: 'high',
        explanation: 'Intentionally discourages the employee from consulting other teammates or supervisors.'
      },
      {
        phrase: 'unable to take phone calls',
        tactic: 'Out-of-Band Channel Blockade',
        severity: 'high',
        explanation: 'Explicitly eliminates the most common verification method (calling the executive on the phone).'
      },
      {
        phrase: 'immediately execute an initial earnest wire transfer of $185,000',
        tactic: 'Direct Financial Extraction',
        severity: 'high',
        explanation: 'Urgent instruction to wire capital to an unverified third-party account.'
      },
      {
        phrase: 'before 2:00 PM EST',
        tactic: 'Urgency Deadline Constraint',
        severity: 'medium',
        explanation: 'Creates a narrow time window to bypass standard CFO dual-approval workflows.'
      }
    ],
    urgencyLevel: 'Aggressive / Coercive',
    impersonationTarget: 'David Sterling (Internal CEO)',
    safetyActions: [
      'Freeze all wire transfer requests matching this email.',
      'Conduct out-of-band verbal phone verification via pre-established executive direct line.',
      'Inspect email headers for DKIM/SPF domain spoofing alignment.',
      'Notify corporate cybersecurity and security operations center (SOC).'
    ]
  },

  'chat-family-emergency': {
    id: 'SCAM-6192-CHT',
    channel: 'chat',
    targetEntity: 'Parent / Family Member',
    timestamp: '2026-11-12 11:10:04 UTC',
    inputText: 'Hey Mom, my phone fell into water and got totally ruined. This is my temporary number from a friend. I\'m stuck at the clinic and urgently need $450 to pay the medical bill right now because my banking app isn\'t verified on this temporary phone yet. Can you please Zelle or CashApp it to: quick-pay-assistant@health-rx.net? I will pay you back tonight when I get home.',
    riskScore: 92,
    riskLevel: 'high',
    verdict: 'IMPERSONATION SOCIAL ENGINEERING / FAMILY EMERGENCY SCAM',
    summary: 'Highly manipulative social engineering targeting parental instinct. Employs a pre-fabricated excuse for a new unrecognized telephone number ("phone fell into water") and manufactures an immediate urgent medical necessity requiring non-traceable instant P2P payment.',
    detectedTriggers: [
      {
        phrase: 'my phone fell into water and got totally ruined',
        tactic: 'Pretext for Unrecognized Identity',
        severity: 'high',
        explanation: 'Explains away why the caller ID does not match the real child\'s contact card.'
      },
      {
        phrase: 'stuck at the clinic and urgently need $450',
        tactic: 'Emotional Empathy Exploitation',
        severity: 'high',
        explanation: 'Leverages acute parental protective concern to prompt rapid unverified action.'
      },
      {
        phrase: 'Zelle or CashApp it to: quick-pay-assistant@health-rx.net',
        tactic: 'Irreversible P2P Payment Funnel',
        severity: 'high',
        explanation: 'Directs funds to an obscure third-party address with zero dispute protection.'
      }
    ],
    urgencyLevel: 'Aggressive / Coercive',
    impersonationTarget: 'Family Member (Child)',
    safetyActions: [
      'Stop and DO NOT send money via P2P apps (Zelle, CashApp, Venmo).',
      'Call your family member\'s original existing phone number or call another close family contact.',
      'Ask a personal "family security question" that only your actual child could answer.'
    ]
  },

  'url-paypal-phish': {
    id: 'SCAM-1038-URL',
    channel: 'url',
    targetEntity: 'E-commerce User',
    timestamp: '2026-11-12 08:45:00 UTC',
    inputText: 'https://security-center-resolution.paypa1-billing-support.com/webscr?cmd=_login-run',
    riskScore: 99,
    riskLevel: 'critical',
    verdict: 'MALICIOUS TYPOSQUATTING CREDENTIAL HARVESTER',
    summary: 'Active credential theft site cloning the PayPal Account Resolution Center. Incorporates character replacement (numeral "1" replacing letter "l" in paypa1) and suspicious nested subdomains.',
    detectedTriggers: [
      {
        phrase: 'paypa1-billing-support.com',
        tactic: 'Homoglyph & Typosquatting',
        severity: 'high',
        explanation: 'Substitutes lowercase "l" with numeral "1" to deceive visual inspection on mobile browser address bars.'
      },
      {
        phrase: 'security-center-resolution',
        tactic: 'Deceptive Trust Brand Padding',
        severity: 'high',
        explanation: 'Appends legitimate-sounding security keywords to mask the illicit root domain.'
      },
      {
        phrase: 'cmd=_login-run',
        tactic: 'Cloned Legacy Authentication Signature',
        severity: 'medium',
        explanation: 'Mimics authentic PayPal legacy CGI scripts to appear authentic to automated crawlers.'
      }
    ],
    urgencyLevel: 'Normal',
    impersonationTarget: 'PayPal, Inc.',
    domainAnalysis: {
      domain: 'paypa1-billing-support.com',
      registeredDaysAgo: 1,
      typosquattingTarget: 'paypal.com',
      sslStatus: 'Valid DV SSL (Common phishing obfuscation)',
      reputationScore: 0
    },
    safetyActions: [
      'DO NOT open this link in any browser or enter passwords.',
      'Submit URL to Google Safe Browsing and Microsoft SmartScreen.',
      'Block domain across corporate DNS and secure web gateways.'
    ]
  }
};

export const MOCK_HISTORY_ITEMS: HistoryItem[] = [
  {
    id: 'DEC-8921-IMG',
    title: 'executive_portrait_sample_hd.jpg',
    type: 'image',
    timestamp: '10 mins ago',
    verdict: 'Synthetic Generated',
    authenticityScore: 12,
    riskLevel: 'critical',
    fileOrInput: '3.4 MB JPEG',
    sizeOrLength: '1024 x 1024 px'
  },
  {
    id: 'DEC-7440-AUD',
    title: 'executive_urgent_voicemail.wav',
    type: 'audio',
    timestamp: '28 mins ago',
    verdict: 'Voice Clone Detected',
    authenticityScore: 8,
    riskLevel: 'critical',
    fileOrInput: '1.2 MB WAV',
    sizeOrLength: '00:44 duration'
  },
  {
    id: 'DEC-5104-IMG',
    title: 'field_journalist_raw_shot.png',
    type: 'image',
    timestamp: '1 hour ago',
    verdict: 'Authentic Verified',
    authenticityScore: 94,
    riskLevel: 'low',
    fileOrInput: '6.8 MB PNG',
    sizeOrLength: '4096 x 2730 px'
  },
  {
    id: 'DEC-3392-VID',
    title: 'press_briefing_statement_snippet.mp4',
    type: 'video',
    timestamp: '2 hours ago',
    verdict: 'Temporal Manipulation',
    authenticityScore: 24,
    riskLevel: 'high',
    fileOrInput: '14.8 MB MP4',
    sizeOrLength: '01:12 @ 60fps'
  },
  {
    id: 'SCAM-2910-SMS',
    title: 'Chase Bank ALERT: $2,840...',
    type: 'scam',
    timestamp: '3 hours ago',
    verdict: 'Critical Smishing',
    authenticityScore: 4,
    riskLevel: 'critical',
    fileOrInput: 'SMS Message',
    sizeOrLength: '240 chars'
  },
  {
    id: 'DEC-1209-AUD',
    title: 'podcast_interview_host_mic.flac',
    type: 'audio',
    timestamp: '5 hours ago',
    verdict: 'Authentic Verified',
    authenticityScore: 96,
    riskLevel: 'low',
    fileOrInput: '22.1 MB FLAC',
    sizeOrLength: '12:30 duration'
  },
  {
    id: 'SCAM-4819-EML',
    title: 'CEO Apex Acquisition Wire...',
    type: 'scam',
    timestamp: '8 hours ago',
    verdict: 'CEO Fraud BEC',
    authenticityScore: 6,
    riskLevel: 'critical',
    fileOrInput: 'Email Body',
    sizeOrLength: '142 words'
  },
  {
    id: 'DEC-9031-VID',
    title: 'cctv_facility_entryway_cam02.mp4',
    type: 'video',
    timestamp: '12 hours ago',
    verdict: 'Authentic Verified',
    authenticityScore: 91,
    riskLevel: 'low',
    fileOrInput: '48.2 MB MP4',
    sizeOrLength: '03:45 duration'
  }
];

export const MOCK_REPORTS: ForensicReport[] = [
  {
    id: 'REP-2026-081',
    referenceCode: 'DCP-FORENSIC-0819',
    title: 'Executive Deepfake Face & Voice Synthesis Dossier',
    generatedAt: 'Nov 12, 2026 10:45 UTC',
    targetSubject: 'Executive Media Assets (ID: DEC-8921 & DEC-7440)',
    analyst: 'Automated Forensic Engine v4.2 + Cryptographic Hash Stamping',
    verdict: 'SYNTHETIC_GENERATED',
    confidence: 97.4,
    riskLevel: 'critical',
    complianceStandard: 'ISO/IEC 27037:2016 Digital Forensics Standard',
    hashSHA256: '9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08',
    summary: 'Comprehensive forensic analysis confirms multi-vector digital manipulation. Both synthetic image and cloned audio sample present statistical signatures of neural generative adversarial networks and autoregressive diffusion vocoders.'
  },
  {
    id: 'REP-2026-079',
    referenceCode: 'DCP-FORENSIC-0774',
    title: 'Press Briefing Video Temporal Tampering Audit',
    generatedAt: 'Nov 11, 2026 16:20 UTC',
    targetSubject: 'Media Broadcast Segment (DEC-3392-VID)',
    analyst: 'Automated Forensic Engine v4.2',
    verdict: 'TEMPORAL_MANIPULATION',
    confidence: 94.2,
    riskLevel: 'high',
    complianceStandard: 'NIST SP 800-86 Guide to Forensic Media Integration',
    hashSHA256: '5e884898da28047151d0e56f8dc6292773603d0d6aabbdd62a11ef721d1542d8',
    summary: 'Frame-by-frame analysis uncovered targeted facial replacement across 76 frames. Boundary masking artifacts and desynchronized speech phonemes indicate synthetic face reenactment.'
  },
  {
    id: 'REP-2026-075',
    referenceCode: 'DCP-FORENSIC-0742',
    title: 'Field Photography Optical & Biometric Verification Report',
    generatedAt: 'Nov 10, 2026 14:12 UTC',
    targetSubject: 'Investigative Documentary Photography (DEC-5104-IMG)',
    analyst: 'Lead Forensic Specialist & Engine v4.2',
    verdict: 'AUTHENTIC_VERIFIED',
    confidence: 98.1,
    riskLevel: 'low',
    complianceStandard: 'C2PA Coalition for Content Provenance & Authenticity v2.1',
    hashSHA256: '4b227777d4dd1fc61c6f884f48641d02b4d121d3fd328cb08b5531fcacdabf8a',
    summary: 'Verified authentic camera capture. Natural CMOS PRNU silicon noise verified across all channels. Organic rPPG cardiovascular blood flow pulse verified with zero synthetic upscaling artifacts.'
  }
];

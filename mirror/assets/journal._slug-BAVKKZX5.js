import{t as e}from"./link-BUDJ31Fw.js";import{t}from"./jsx-runtime-NZYk81nU.js";import{i as n,m as r,t as i,u as a}from"./index-Dl_63dXK.js";import{t as o}from"./EditorialText-BAfgz7Ux.js";var s={"personal-context-system-research":`At Phinlo, our technical goal is to organize the people, events, conversations, and changing states of everyday life into an evolving, evidence-traceable context that personal agents can use. The challenge is not simply to collect another type of signal or enable a model to remember more text. Real life rarely comes with explicit identity labels or clear task attribution. Information is often incomplete, subsequent evidence can change an earlier interpretation, and long-term understanding must ultimately support meaningful services.

This technical pipeline connects several research problems: what evidence sensors provide, what multimodal representations preserve, how events give rise to grounded claims, how those claims enter persistent memory, and whether such memory can support state prediction and action. Cross-temporal and cross-context annotation is central to this approach. By linking interpretations that could not be confirmed at the time with evidence that becomes available later, personal memory can gradually become more faithful to lived experience, while creating testable examples for research into real-world behavior understanding.

This article distinguishes mechanisms described in our existing system, findings from external research, and testable research hypotheses. Model training, dynamic prediction, early-fusion foundation models, and certain open-platform mechanisms remain research or design directions. Each requires its own experimental evidence; a comprehensive architecture diagram is not a substitute for validation.

## 1. The Computational Challenge of Real-World Context

### From describing an input to understanding a person over time

Transcribing an audio recording or describing an image primarily addresses what is present in the immediate input. Personal context requires additional questions: how does this information relate to the user, what activity did it occur in, which people and matters does it involve, what remains uncertain, and how does it change the system’s existing understanding of the user?

For example, “Could you take care of this?” can be transcribed accurately without identifying the addressee, the matter being discussed, or the person responsible. A video may be accurately described as “several people talking” without establishing who is the user’s colleague, which project they are discussing, or whether a decision was made. A fluent account of sensory input does not establish correct event attribution, and correct attribution does not establish what happened afterward.

This makes personal context a partially observable problem. Sensors capture only part of reality; much of a person’s knowledge, intentions, relationships, and constraints is not directly observable in those signals. The system must use prior context to interpret new evidence while allowing that evidence to revise prior context. Personal memory is therefore both an output of perception and an important input to subsequent perception.

## Four distinct technical objects

These four objects share data but represent different tasks. Maintaining a personal memory tree does not establish a world model capable of predicting behavior. Predicting a choice does not establish which choice should be recommended. Distinguishing these layers helps clarify what each mechanism addresses and what remains unresolved.

## Multiple timescales coexist

Raw audio, images, and physiological samples have different temporal resolutions. Processing windows introduce another unit of time, while the semantic boundaries of a conversation, commute, or work discussion may not coincide with those windows. Relationships and project progress may span much longer periods, and long-term preferences require repeated evidence.

In the prototype described on October 22, understanding was organized around five-minute windows, drawing on user background, audio information, and an existing knowledge graph. Windows were then combined into relatively self-contained events, from which claims potentially worth retaining in long-term memory were extracted. Five minutes was the processing granularity of that implementation, not a definition of event duration or a service latency target. Event boundaries still need to be determined from evidence such as continuity of activity, topic, and participants.

From a research perspective, the transition between fixed windows, semantic events, and long-term states determines which information is combined and which related information becomes separated. Incorrect event segmentation is more than a presentation issue: it may separate the circumstances of an arrangement from its consequences, affecting responsibility attribution and task updates.

| Object | Primary question | Required evidence |
| --- | --- | --- |
| Event record | What observable activities took place during a period? | Audio, vision, time, and other records |
| Persistent personal memory | Which people, relationships, preferences, and matters relate to the user? | Cross-event associations, provenance, and update history |
| Dynamic personal model | How might states and needs change after new events and over time? | Temporally ordered states and subsequent outcomes |
| Human behavior trajectory model | How are actions and outcomes distributed given background and situation? | History, choices, constraints, and outcomes across situations |

# 2. Multimodal Fusion and Information Preservation

## The value of different modalities lies in complementary evidence

Audio provides conversational content, environmental sounds, pauses, and aspects of speech delivery. Much of this information is difficult to recover if not captured when it occurs. Vision provides clues about spatial surroundings, activity, and nearby objects, reducing ambiguities that arise when a scene is inferred from sound alone. Physiological recordings such as photoplethysmography (PPG), together with available motion information, can add evidence of bodily changes and activity context, although their meaning depends on measurement quality and the situation.

These modalities do not require identical sampling densities. Sparse images may provide sufficient background in a stable scene, whereas a spoken sentence is transient. Whether to capture another image or activate an additional sensor at a particular moment can be formulated as information acquisition under resource constraints, rather than a pursuit of more sensors or pixels.

Ego-Exo4D includes online multimodal recognition under energy constraints, demonstrating how sensor activation, acquisition cost, and recognition performance can be considered together [4]. This provides a reference for adaptive sensing, but results on skilled activities cannot be transferred directly to all-day personal context, and head-worn and wrist-worn inputs belong to different data domains.

## Three forms of alignment

The first is acquisition-time alignment: how device timestamps, clock drift, transmission delays, and sampling intervals correspond. The second is interaction at the representation level: how an audio segment, nearby images, and physiological sequences inform one another inside the model. The third is semantic association:

whether conversations at different times concern the same person or matter, and whether later outcomes clarify earlier arrangements.

These forms are not interchangeable. Synchronizing timestamps does not tell a model which physiological change is relevant to a conversation. Combining multimodal features within one network does not establish that it can identify the same task when mentioned days later. Even effective cross-temporal memory cannot recover signals that were entirely lost during acquisition.

MuLT investigates cross-modal attention across unaligned sequences sampled at different rates, showing that useful interactions can be learned without forcing every modality onto the same sampling grid [2]. It offers a methodological reference, although its tasks differ from long-term memory in continuous wearable sensing.

## The limitations of late fusion depend on what is discarded early

Our framework describes a late-fusion approach used at one stage: speech recognition, environmental sound understanding, and visual understanding independently produce text, which is then consolidated into a window-level narrative. This enables modular replacement, graceful degradation when a component fails, rapid validation, and reuse of existing models.

The limitation arises when independent outputs are compressed into summary text too early. Transcription may preserve words but omit intonation or overlapping speech. A visual summary may retain “in an office” while losing the exact time of an action. If a physiological sequence is reduced to a mean, its local fluctuations become difficult to examine in relation to an activity.

From an information perspective, a summary produced deterministically from raw input cannot create new observational information about the target task. The more important question is whether the information retained is sufficient for that task. A coarse summary may suffice for scene classification but not for judgments involving precise temporal relationships, tone, or brief changes.

This does not mean late fusion necessarily loses all temporal relationships. Independent encoders that preserve fine-grained features, timestamps, and quality information can still support rich subsequent interaction. A rigorous comparison is therefore not whether early fusion is always superior, but what is compressed at which layer and whether the resulting representation supports the required judgment. Multimodal learning literature likewise treats representation, alignment, and fusion as related research problems rather than a single binary choice [1].

## A testable definition of early fusion

In our research context, early fusion means preserving temporal structure and enabling joint or interacting representations of audio, vision, physiology, and motion before each modality is compressed into an independent final semantic conclusion. This may involve separate encoders with cross-modal interaction or a more unified architecture; a joint representation does not require concatenating all raw signals.

The appropriate interaction layer, training objective, handling of missing modalities, and integration of personal history must be determined experimentally. Incorporating user background and a knowledge graph into an Omni model prompt demonstrates that personal context participates in interpretation. It does not, by itself, establish that an early-fusion foundation model has been trained. The existing pipeline and future modeling direction must remain distinct.

An important control is to compare fusion approaches using the same personal background and similar computational budgets. Otherwise, gains may arise from more historical information, a stronger base model, or longer reasoning rather than the fusion mechanism. Clock offsets, visual occlusion, noise, and missing sensors should also be introduced deliberately to test whether joint representations remain useful beyond segments with complete signals.

## Connections to research on everyday perception

Ego4D established research tasks around memory and future activity in real-world egocentric video. EgoLife extends this direction to event recall, relationship understanding, habits, and task tracking for life assistants [3, 5]. Real-world perception is therefore an established research area. Phinlo’s questions should be studied within this broader field: how sparse wrist-worn vision, audio, and physiological signals can be used together; how identities and ongoing matters can be associated consistently over time; and how errors can be corrected through later evidence.

The limitations discussed in EgoLife—including the dependence of person recognition on superficial cues and the difficulty of multi-step reasoning through a single retrieval—are relevant to long-term context systems [5]. These connections help define research tasks, but do not establish that any existing system has already solved them or achieved superior performance.

# 3. egoEMOTION and Internal States in Context

## Extending the study of human states

Recognizing that someone is working, conversing, or resting is related to, but different from, understanding their experience during that activity. egoEMOTION introduces emotion and personality into egocentric perception research, offering a direct reference for this distinction [6]. For Phinlo, the value is not merely adding a feature called emotion recognition, but understanding what evidence is required to connect external events, bodily responses, and subjective experience.

The study includes 43 participants and more than 50 hours of experimental data, combining head-worn eye video, head motion, PPG, and other physiological measurements. Emotional self-reports were collected after tasks, while personality was characterized using a Big Five questionnaire. Its primary baselines classify using statistical features of eye, motion, and physiological signals; they should not be characterized as a validated joint large model combining semantic scene imagery with heart rate. The experiments support studying complementary signals, but adding modalities did not produce clear gains on every task. Leave-one-subject-out cross-validation for the conventional baselines provides an initial test across participants, not validation across devices or over extended periods.

The nature of the labels is particularly important. Emotion labels come from subjective reports, not direct sensor measurements of psychological ground truth. Retrospective reports after a task do not constitute second-by-second emotional trajectories within it. Personality is a relatively stable trait, distinct from situational tension or excitement. Storing all three in the same profile field risks prematurely turning short-term fluctuations into personality judgments.

## What can be learned from its research methodology?

We can distinguish three kinds of evidence: event records describe what happened; physiological records describe measured changes; and user reports describe the experience in the person’s own terms. Interpretations should build on these distinctions rather than combine them into an undifferentiated statement such as “the user is under considerable stress.”

For example, a physiological change after a work conversation admits several testable explanations: the conversation may be related to the experience; movement or posture may affect measurement; the person’s baseline may already differ at that time; or the signal may contain artifacts. Adding context does not establish causation. It makes candidate explanations more specific and provides context for verification.

Research can therefore ask how much additional information physiology contributes when activity, time, and individual baseline are comparable; whether real speech content improves state estimation; whether performance holds for unfamiliar users, new situations, and long-term use; and whether the system can refrain from interpretation when evidence is insufficient. These are research directions motivated by the task, not validations already performed for Phinlo by egoEMOTION.

## Device and data distributions define the limits of transfer

Retrospective labels, non-longitudinal data collection, and possible confounding between task movements and emotion limit the scope of the study’s conclusions [6]. Eye-tracking and pupil features from head-worn devices cannot simply be replaced by a wrist camera, and PPG contact conditions differ between head and wrist. The transferable elements are task formulation, the distinction between signals and labels, and user-level validation; specific features and performance must be studied under actual input conditions.

This also explains the importance of cross-temporal information. Later user confirmation or recurring situations may help evaluate a prior state hypothesis, but cannot turn a single reaction into a stable personality trait or a statistical association into a clinical diagnosis. Emotion classification, useful understanding of personal state, and service effectiveness require separate evidence.

# 4. Cross-Temporal and Cross-Context Annotation and Deferred Confirmation

## Real-world events do not come with complete labels

Digital messages often carry a sender, recipient, and conversation position. In-person exchanges frequently lack such metadata. People say “you,” “him,” or “that thing we discussed earlier,” without repeating names or project titles. A discussion may express only an intention, while the decision or actual outcome emerges later.

Multimodal understanding therefore does not operate on a collection of segments with preassigned people and matters. It must handle both observations and latent attribution: who spoke, who was referred to, who accepted a task, which ongoing work it belongs to, and which interpretations remain candidates rather than established facts.

Some uncertainties can be resolved with better models; others reflect evidence that was simply unavailable at the time. Additional reasoning cannot turn the latter into facts. The November 11 discussion explicitly

incorporated preserving uncertainty and awaiting later verification into the cross-temporal and cross-context annotation pipeline.

## A confirmation process spanning different conversations

Consider an anonymized illustration combining two explanations from that discussion. In a brief conversation, a user tells a colleague, “Could you take care of this?” The system recognizes a work arrangement but may not know the recipient. Comparing the language with existing matters and related people, it identifies work potentially assigned to Colleague A, retaining that attribution as provisional and pending confirmation.

Later, while speaking with Colleague B, the user mentions “the thing I asked Colleague A to handle earlier.” This evidence comes from a different conversation partner yet may confirm who was responsible for the earlier arrangement. The system can return to the original event and update its attribution and degree of certainty.

| Stage of evidence arrival | Supported judgment | What cannot also be inferred |
| --- | --- | --- |
| Initial brief conversation only | A work arrangement occurred; the recipient is unknown. | The recipient’s name or whether the task was completed. |
| Semantic match to existing matters | A person and matter are plausible candidates. | Semantic similarity establishes the same task. |
| Later conversation with a third person | New evidence may confirm the earlier responsible person. | The person’s true motivation or task effectiveness. |
| Attribution verified | Update the earlier event and related memories. | Other judgments lacking new evidence are automatically true. |

Two complementary processes are at work: prior memory helps interpret the current segment, while subsequent segments help revise the past. The mechanism does not require every detail to be correctly identified at first encounter, nor guarantee that all uncertainties will eventually be resolved.

## Online understanding and retrospective completion are distinct tasks

The distinction can be illustrated using filtering and smoothing in state estimation [7]. Online understanding uses only observations obtained up to time t. Retrospective completion allows earlier states to be re-estimated after subsequent evidence arrives.

Online: p(z_t | x_(1:t)) Retrospective: p(z_t | x_(1:T)), T > t

Here, x represents observations acquired over time, and z represents the person, task attribution, or state to be estimated. This is an analogy about problem formulation, not a claim that the system uses Kalman filtering or that natural-language relationships satisfy linear Gaussian assumptions.

The distinction matters especially for evaluation. Later confirmation can provide a retrospective label, but must not be introduced into the online system’s input prematurely. Otherwise, what could be understood at

the time and what became known later are conflated into a single score, overstating online performance and obscuring the actual contribution of deferred confirmation.

## Annotation is more than labeling individual segments

Raw segments are clues. A useful cross-temporal annotation also captures what was initially unknown, what candidate interpretations existed, what subsequent evidence supported or overturned them, and what was ultimately confirmed. It establishes not only that “this segment concerns A,” but also that this could not responsibly be asserted as fact before a certain point.

Such material may support training or evaluation of real-world event understanding, particularly person attribution, task association, and preservation of uncertainty. Subsequent evidence can itself be wrong. If the same model generates the initial judgment, the later confirmation, and the final score, circular self-validation becomes a risk. Reliable evaluation labels require independent verification of key people and events, including unresolved cases rather than only successful resolutions.

Confirmation of one relationship should not contaminate other fields. Identifying a responsible person does not establish that the task is complete. Identifying Colleague A by name does not establish that A genuinely agreed at the time. Supervision targets must remain within the scope of what the evidence supports.

## Uncertainty should be managed, not concealed

A possible representation distinguishes unresolved, candidate, pending confirmation, confirmed, and refuted judgments. This is a proposed research formulation; the source discussions do not specify an implemented, calibrated probability model. A model’s claim of “90% confidence” does not mean its actual accuracy is 90%.

Further research must assess how many events the system confirms and at what accuracy, how much useful information remains when forced attribution is reduced, and how often subsequent evidence corrects errors versus incorrectly revising valid memories. A person who never reappears may remain only partially understood. This reflects the limits of evidence coverage and should not be filled in through language generation.

# 5. From Event-Level Claims to Persistent Personal Memory

## An event may produce multiple claims—or no lasting claim at all

The October 22 discussion describes a mechanism more specific than retaining all information: a self-contained event may yield zero, one, or several claims, which are assessed for relevance to existing branches. A conversation may concern both work progress and relationships. Other events may lack lasting significance and should not be forced to yield personality conclusions merely to complete a profile.

A claim here is a scoped, evidence-backed statement, such as “a particular person is responsible for the current matter” or “the user has recently been interested in a technology.” It is neither an inherently correct fact nor necessarily a training label. An event summary, an inferred long-term preference, and an inferred emotional state have different evidence requirements and should not enter memory with identical certainty.

A testable claim record needs to represent more than the sentence itself.

| Element | Technical purpose |
| --- | --- |
| Subject and matter | Identify who and what a claim concerns; retain unresolved references. |
| Claim content and type | Distinguish observations, states, relationships, inferences, and hypotheses. |
| Supporting events and segments | Trace to actual evidence rather than merely similar text. |
| Occurrence time and validity interval | Specify whether something was true then or remains valid now. |
| Knowledge or revision time | Record when the system learned something and why its understanding changed. |
| Confirmation status and counterevidence | Preserve unknowns, conflicts, and subsequent verification. |

This is an illustrative minimum research representation, not a database schema published in the source materials. It explains why a sentence and embedding alone cannot capture the full semantics of memory, and why structured information must retain supporting links to the original events.

## Incremental writing, periodic consolidation, and on-demand retrieval

The described writing process compares new claims with hierarchical nodes, searches from the top down for relevant positions, enters multiple branches where appropriate, and updates the corresponding node descriptions. A new piece of information can therefore affect both an ongoing work matter and a relationship without being forced into a single folder.

Periodic consolidation serves a different function: reviewing relationships between new and existing information, whether new nodes are needed, and whether the current organization remains suitable. Continuous writes prioritize timeliness; periodic consolidation handles structural accumulation. They are not duplicate summarization steps. At retrieval time, a downstream agent can read high-level summaries first, expand relevant branches, and return to specific events for detail when needed.

A related engineering idea is Karpathy’s LLM Wiki: preserving sources, continuously maintaining linked knowledge with an LLM, and distinguishing ingest, query, and lint operations [14]. It is an engineering proposal rather than a peer-reviewed algorithm. Terminology in an internal transcript is not sufficient to establish that Phinlo directly reproduces a particular implementation.

## Trees organize; graphs connect across relationships

A hierarchy can organize knowledge of who a person is and what they are working on into progressively detailed layers. This supports a summary-first, evidence-on-demand approach within limited context. Real relationships, however, do not conform to a single tree: one person may participate in several projects, an event may involve family and work, and a preference may manifest across activities.

Trees and graphs are therefore not mutually exclusive database approaches. Trees can organize and support navigation, while graphs can represent entities, relationships, and cross-branch support. The key question is

which links have real evidence and which are merely semantically similar. Similarity retrieval can identify candidates but cannot independently prove that two names refer to the same person or two conversations concern the same task.

RAG provides a basis for retrieving external material in response to questions. MemGPT shows that memory access also involves scheduling between limited context and external storage. MemoryBank and A-MEM explore continual updates, selection, and evolving memory links [8–10, 12]. These works give concrete meaning to memory as a maintenance mechanism, but do not substitute for real-world person attribution or cross-temporal verification.

## Learning something later versus reality changing later

Suppose a task was assigned to A on Monday but the system only confirms this on Wednesday. The event time is Monday; the time of knowledge acquisition is Wednesday. Alternatively, A may have been responsible on Monday before the task was formally reassigned to B on Wednesday. That is a change in reality, not a correction to Monday’s interpretation.

Overwriting every old statement with a new one erases this distinction. Bitemporal representations and fact-validity intervals in temporal knowledge graphs provide a clear reference [13]. They can represent when information became known and when it was valid, but this representational capacity does not establish whether the evidence is trustworthy.

Persistent memory must also distinguish conflicting records, real changes in relationships, and people behaving differently across contexts. A person who usually prefers solitude but is lively at a gathering is not necessarily contradicting that preference. Eliminating contextual differences as conflicts may undermine understanding.

## Two approaches called PersonaTree address different problems

Two studies use the name PersonaTree and should be distinguished. One, titled PersonaTree, investigates how person understanding develops from evidence. The other, within the Inside Out framework, explores maintaining a core profile through a controlled structure [15, 16].

screenshot: database table placeholder

The lifecycle-memory approach links evidence, recurring patterns, and relatively stable understanding in a three-level structure maintained through conservative writing, confidence-guided consolidation, and query-dependent expansion of support paths [15]. Its research contribution is making the development of person

| Comparison | PersonaTree lifecycle memory | PersonaTree in Inside Out |
| --- | --- | --- |
| Primary object | Event evidence supports patterns, then relatively stable person-level knowledge. | Continuously maintain attributes within a schema-constrained profile. |
| Leaf meaning | Specific timestamped evidence. | Attribute descriptions with length budgets. |
| Maintenance focus | Conservative writing, support/conflict validation, and confidence-guided consolidation. | Generate ADD, UPDATE, DELETE, and NO_OP operations. |
| Reading focus | Expand evidence-support paths as needed for the question. | Use a compressed profile first; retrieve more as needed. |

understanding explicit: similar events need not support the same conclusion, and immature evidence need not immediately become a stable judgment. Evidence that does not meet grouping criteria may remain as isolated leaves before offline aggregation. More stable knowledge is formed only after sufficient support and temporal coverage. Confidence updating in the paper is a system scoring mechanism; a probabilistic form alone does not establish calibrated correctness probabilities.

Inside Out constrains profile growth through a controlled schema. MemListener produces executable memory operations and learns improved maintenance decisions [16]. It is trained through supervised fine-tuning and reinforcement learning, with weights frozen at application time. The fast path uses the tree directly; for detail, the tree guides querying, retrieval, and reranking. Memory-writing policy can thus become a learned component distinct from the answering model. Whether an operation is legal and a path exists remains separate from whether the semantic update is correct. An executor can enforce structure, but syntax cannot prove accurate profile understanding.

The two works provide different references for Phinlo: the former helps investigate when evidence supports higher-level understanding; the latter helps examine maintenance cost and operation policies for long-term profiles. Neither directly proves that speakers in real-world audio have been mapped to actual people, nor replaces experiments on multimodal event reconstruction or later conversational evidence.

Three questions are worth testing in comparisons. First, do tree levels represent topical classification or abstraction from evidence to understanding? Similar appearance should not conflate the two. Second, when a conflict occurs, should the fact change, its validity interval change, or only its uncertainty state? Third, can the answering system access supporting paths and counterevidence rather than only a fluent compressed profile?

Such comparisons are more informative than observing that both methods use trees, and avoid combining node semantics, training methods, and results from separate papers into a method that neither actually proposes.

## Evidence and derived understanding must remain distinguishable

High-level summaries conserve context but may omit conditions, tone, exceptions, and counterevidence. Episodic memory preserves specific experiences; semantic memory preserves cross-event generalizations. Generative Agents connects experience, retrieval, reflection, and planning, providing an architectural reference. Its plausible sandbox behavior is not equivalent to accurate prediction of real individuals [11].

A subtler concern is self-reinforcement. An uncertain inference may enter a profile, be injected into the perception model as background, and then be “recognized” again by that model. Without source-type distinctions, the same conjecture can appear independently confirmed several times. Original observations, user confirmations, model inferences, and external materials must remain distinguishable to prevent repeated citations from masquerading as independent evidence.

Correcting names and dictionary entries, merging person records, adding files, and withdrawing inaccurate interpretations are important memory-update pathways. They are not merely editing features: they contribute to reliable supervision and limit error propagation.

## 6. Dynamic Personal States and Proactive Services

Personal memory addresses what happened previously and which people and matters are relevant to the user. Proactive services require a further question: given the user’s background and current circumstances, what

changes merit attention, and is action appropriate? Our October 22 discussion proposed research into dynamic personal states on top of the memory structure, using the passage of time, new events, and public information as inputs to explore subsequent behavior, needs, and appropriate service timing. This remains a research question; existing event reconstruction and memory capabilities do not establish precise prediction of individual actions.

## A state is more than a long-term profile

To make the problem tractable, personal state can be divided into three related components that evolve at different rates. This is a research formulation, not a finalized module architecture. The first is relatively stable background, including experiences, knowledge, relationships, and enduring interests. These provide priors for interpreting new events but may themselves change with new evidence. The second is short-term state, including current activity and observable physiological or interaction changes. The third is task state: whether a matter is being discussed, arranged, executed, or completed; who is responsible; and which outcomes remain unconfirmed. Stable background cannot replace current circumstances, short-term fluctuations should not immediately become personality traits, and an arrangement is not evidence of task completion.

Task state must be maintained alongside the certainty of its evidence. In the November 11 example, a brief unnamed conversation can initially be linked provisionally to a work matter, with a later conversation involving a third person supplying sufficient evidence to confirm who took responsibility. What changes is not merely task progress, but also the system’s understanding of the earlier event. Dynamic personal modeling therefore involves two kinds of updates: actual changes in people and matters, and changes in our interpretation of previous states as evidence becomes available. Conflating the two risks interpreting a corrected recognition as a change of mind, or treating a previously unconfirmed arrangement as a lasting commitment.

This direction can be expressed as a state-transition problem that still requires formal specification. Given relatively stable background, the current state, and supporting evidence, how do time, new events, and relevant public information alter the distribution of future states? The passage of time is not always an uninformative wait: a matter with no recorded progress for a long period may warrant re-examination. Public information may change external conditions for ongoing work. These observations can only generate candidate changes that need verification. Not recording an event does not establish that it did not happen, and news relevant to someone’s profession need not affect their current decision. Missing information, real-world change, and evidence updates must remain distinct.

## Behavior prediction and service decisions

Predicting what someone will do and deciding what to recommend are different problems. The former describes behavioral tendencies in a particular context; the latter also involves user goals, feasible alternatives, potential consequences, and intervention costs. A tendency to delay a task does not make continued delay the recommended choice. An action with a low predicted probability need not be discouraged. Proactive services must not convert behavioral frequencies directly into value judgments or treat inferred goals as confirmed intentions.

Proactive services are also constrained by attention. A relevant reminder can still be inappropriate in timing, tone, or frequency. Research should ask not only whether a need was identified, but also whether evidence is sufficient, whether interruption is appropriate, and whether the user welcomes assistance. The trigger thresholds discussed internally are best understood as decision boundaries to investigate, not established universal values. For uncertain, low-urgency matters, it may be preferable to retain a clue or seek verification

through later interaction. For recurring changes connected to a user’s explicit interests, the system can investigate suitable ways to offer help. These strategies and their comparative value require experiments, not isolated examples.

## Evaluating state understanding

Evaluation should separate whether state estimates agree with verifiable events, whether behavior predictions generalize to new situations, whether users recognize inferred needs as relevant, and whether reminders cause unnecessary interruption. Each requires different evidence. Later confirmation can test provisional judgments, but evaluations must include unresolved or corrected cases as well as successful matches. A lack of response to a reminder does not establish effectiveness or ineffectiveness; interpretation requires actual task changes and user feedback. Such evaluation distinguishes more accurate understanding, better prediction, and more useful services without collapsing them into a single personalization score.

## 7. Human Behavior Trajectory Models and Real-World Supervision

Another research direction discussed on October 22 extends continuous personal records toward models of human behavior trajectories. The basic unit is not an isolated action, but the relationship between background, situation, action, and consequence: what experience and knowledge a person brings, what constraints apply when something happens, which action is taken, and what changes afterward. This motivates a conditional prediction problem: given available personal history and contextual evidence, which actions and outcomes are more likely? No finalized training objective, data specification, or model results were provided in that discussion. The framework remains a research hypothesis.

### What additional evidence does real-world behavior provide?

The motivation is that people described in language and people acting in real life do not necessarily follow the same distribution. Online self-reports reflect communicative intent, audience, and selective disclosure; fiction, scripts, and other narratives are shaped by their authors. What people say they would choose may differ from what they actually do under real constraints. Experience-based Generative Agents and interview-driven individual simulations offer methods for studying human differences [11, 17]. Plausible textual simulations, however, do not establish that a model faithfully reproduces real-world behavior. The aim is not to exclude language data, but to test under which conditions it transfers to actual choices and what otherwise unseen aspects real-world trajectories can add.

Wearable sensing does not automatically reveal the complete truth. People willing to wear devices for extended periods may have particular characteristics. Whether a device is active, its placement, and environmental conditions affect what becomes observable. Some actions occur only in digital tools, while other motives and constraints are never expressed. The device itself may influence behavior. Observations therefore depend on both real-world activity and the acquisition mechanism; failure to observe an action does not label it as absent. Even continuous records require analysis of missingness, selection bias, and reconstruction errors. Real-world origin alone does not establish representativeness across people or situations.

Cross-temporal and cross-context annotation provides a conditional way to enrich evidence. Later conversations, task outcomes, or user confirmation may clarify earlier fragments and connect background, action, and consequence. But later information reduces uncertainty only within its evidential scope.

Confirming that a colleague accepted a task does not establish their motives or that the outcome was entirely caused by the arrangement. For training and evaluation, retrospective labels must be separated from the inputs actually available at prediction time. Introducing future information into the prediction stage would overestimate real-world performance.

## From prediction to recommendations and causality

Using expert decisions as a reference, another direction raised in our discussion, requires an additional step. Two situations must first be assessed for comparability: resources, permissions, knowledge, goals, and tolerance for risk may differ. A favorable outcome achieved by an expert in a superficially similar situation does not mean reproducing the action will yield the same benefit for the current user. Credible recommendations require at least clear comparison groups, feasible actions, outcome measures, and consideration of selection bias and unobserved constraints. This direction can explore decision support, but trajectory similarity alone cannot determine what the user ought to do.

Population simulation and causal inference introduce their own requirements. Population simulation must address sample coverage, interactions between individuals, and distribution shifts under new public events. Simply adding individual models may not reliably predict collective responses. Causal inference must distinguish actions and outcomes that vary together from changes caused by actions, accounting for other factors that affect both. Real-world trajectories enrich observation but do not automatically supply counterfactual outcomes for actions not taken. Research on causal representation learning likewise treats discovering higher-level causal variables from observations as an open research problem [19]. Answering what would happen under an alternative action requires explicit identification assumptions and, where appropriate, interventions, controls, or other validation designs rather than equating prediction accuracy with causality.

## How real-world feedback enters the learning loop

The role of the physical world in agent self-evolution should be interpreted within these evidential boundaries. Our research discussion envisioned supplementing feedback primarily obtained from digital execution environments and simulations with real human actions, constraints, and subsequent outcomes. This does not imply assigning positive rewards to every observed human choice: decisions may reflect limited information, pressure, habits, or scarce resources, while outcomes may be affected by chance. Which trajectories are suitable for learning, which feedback is reliable, and which objectives require user confirmation are separate research questions. Physical RSI is a hypothesis about bringing more real-world feedback into a learning loop, not an established optimal method for learning behavior.

The value of real-world trajectory models must therefore be established through layered experiments. First, assess whether events and person attribution are reliable; then test behavior and outcome predictions in unseen situations; only then evaluate recommendation quality, population transfer, and feedback-driven learning. Evaluation must distinguish future periods for known individuals, previously unseen people, and new external environments to prevent the model from merely memorizing recurring people and scenes. Recording more of real life expands the research scope, but understanding what new capabilities the data enables requires independent validation of evidence quality, prediction boundaries, and decision rationale.

## 8. The Scope of Agent System Self-Evolution

### Which layer is being updated?

Self-evolution here primarily refers to ongoing adaptation of the service system, not automatic updates to foundation-model parameters simply because a device is worn. At least three layers need to be distinguished: personal memory revised by new evidence, adjustments to service policies or skills, and extensions to underlying tool or code capabilities. These changes involve different costs and confirmation requirements.

The nightly workflow described in our framework analyzes the day’s records, gathers additional evidence for important clues, proposes updates to five long-term assets, generates Lens maintenance recommendations, and, where necessary, proposes code or functionality changes. The resulting artifacts enter a secondary confirmation queue. This translates the idea of progressively understanding the user into concrete maintenance tasks rather than an untestable slogan.

### Feedback must connect to verifiable objectives

Frequently dismissing a service may indicate irrelevance, excessive frequency, poor timing, or simply a lack of time. Repeated use of a feature signals a possible need but does not automatically confirm the underlying inference. The system should record factual quality, feedback on needs, and delivery preferences separately rather than collapsing them into a simple reward.

Reflexion uses task feedback to generate verbal reflections that subsequent attempts can retrieve, showing how some task performance can improve without updating foundation-model weights [18]. This does not establish that every form of self-reflection works or that model-generated reflections can replace real feedback. For personal context, it is especially important to determine whether feedback comes from verifiable events and actually supports the objective.

### Generating a capability does not confer permission

An agent may propose new analysis steps, generate code, or suggest tools. It does not thereby gain access to more data or broader execution permissions. A system capable of writing a script to message every contact is not necessarily authorized to execute it.

Self-evolution should therefore be constrained by versioning, evidence, and runtime permissions. Memory changes need a record of what changed and why; tool changes need independent execution tests; complex actions require verification of goals and scope. Improvements should be comparable across fixed and novel tasks, rather than judged solely by longer or more authoritative-sounding reports.

## 9. From Personal Context to Lenses and Tool Systems

The value of personal context extends beyond preserving experience: it enables different analytical programs to answer different questions about the same lived events. A work conversation can help track commitments or understand team relationships; an activity record can support routine reflection or reveal connections to ongoing matters. Our framework calls such an analytical program a Lens. A Lens does not contain a person’s data. It specifies what to examine, how to gather evidence, which capabilities to invoke, and how to structure conclusions. A Lens is thus neither a fixed report nor necessarily an application with a separate database, but a repeatable analytical procedure with an adjustable time range.

Lenses consume organized personal context. The described pipeline forms five-minute windows from multimodal information, aggregates them into semantic events, and writes to five long-term stores: a profile, a dictionary, a personal knowledge graph, a relationship graph, and tracked matters. Each has a different role. The profile organizes relatively persistent background and preferences; the dictionary maintains proper names, forms of address, and corrections; the personal knowledge graph organizes facts and their connections; the relationship graph organizes people and relationships; and tracked matters retain ongoing issues and their states. These roles are inferred from the overall framework, which does not specify a complete schema for each store or a particular graph database or inference model.

## Shared context and versioned data contracts

The five stores are not independent archives. A new conversation can advance a matter while clarifying a relationship; existing relationships can help resolve who “he” refers to in a new conversation. The November 11 discussion further illustrates cross-temporal updates: a brief unnamed exchange can be linked to candidate people and matters while preserving uncertainty, then clarified by a later conversation. Long-term assets are both products of event processing and inputs to subsequent interpretation. User contributions, name corrections, and identity confirmations can also change these assets. An automated inference should not become permanent fact simply because it was recorded once.

When these structures become common inputs for multiple Lenses, their fields become interface contracts rather than internal implementation details. Time ranges, person identifiers, event references, and data availability require stable meanings. The framework proposes versioning for structural changes and basic support for pagination and time filtering. Deeper compatibility, reversal of updates, and historical-state semantics require clarification. The existence of a graph alone does not mean every Lens can retrieve the same fact unambiguously.

## Tools and execution permissions define operational boundaries

The tool layer translates analytical intent into executable capabilities. Our framework divides it into three trust rings. The inner ring contains common first-party tools for reading events, windows, transcripts, health signals, profiles, graphs, long-term memory, and previous outputs. The middle ring comprises controlled platform extensions such as external search, web reading, weather, and image generation. Lenses can declare and invoke these capabilities but cannot independently define arbitrary external access. The outer ring consists of Lens-specific tools, such as domain-specific time-series algorithms, visible only within their execution scope and subject to stronger code isolation and resource constraints. The rings do not rank functional importance; they distinguish platform-known implementations, controlled external interactions, and developer-defined computation. The outer ring remains a future direction in the framework.

## Separating analysis, presentation, and external execution

The existing runtime approach is described as prompt-interpreted: SKILL.md specifies an analysis method, and the runtime invokes declared tools. A proposed formal Lens package adds a manifest declaring identity, version, capabilities, triggers, and time ranges. The first stage invokes authorized tools, analyzes context, and outputs a Markdown report; the second renders the report into user-facing cards. Separating analysis from presentation allows the same analysis to support different formats and enables evidence-gathering and layout logic to be validated independently. This requires a contract specifying what may be rewritten between stages and which facts and quotations must pass through unchanged.

Prompt instructions and runtime permissions are not equivalent. An instruction not to access certain data is a task constraint provided to the model; whether a tool exists, whether its parameters can cross user or time scopes, and whether a write actually takes effect must be determined by the runtime. The framework proposes three write modes: silent, for updating only the Lens’s own state; draft, for producing content awaiting confirmation; and confirm, for requiring confirmation on each execution. These are proposed capability tiers, not a finalized product permission matrix. Enforcement requires authorization checks at execution time, not merely a model’s promise to comply.

A local executor provides a further division of responsibilities. Phinlo identifies what may be worth doing from real-world context, while an existing work agent handles files, documents, or computer operations. The proposed approach is to create a task draft the user can review, then pass it through a unified executor interface to an agent the user already uses. A future embedded, restricted executor could become another backend for that interface. Understanding the user and operating a computer can thus evolve independently: identifying a need is not automatic execution, and generating a report is not completing a task.

The architecture divides services into three recognizable components: long-term context supplies evidence, Lenses organize reasoning for specific questions, and tools and executors perform authorized actions. An open ecosystem expands available analytical methods and specialized algorithms without automatically expanding every program’s data access or action permissions. The boundaries among read-only external interfaces, user-initiated context sharing, and community sandboxes remain to be clarified. They do not establish absolute claims that all data always stays local or that all tools have default access.

## 10. Evidence Contracts and Verifiable Outputs

The most consequential errors in personal context systems often sound entirely plausible. Our materials document several failure modes: a presentation stage rewrites recognized words more fluently, causing a quotation to depart from its source; a system-generated explanation is later treated as something the user actually said that day; a frozen heart-rate reading is interpreted as an improvement; or another participant’s speech is attributed to the user. Each may appear linguistically coherent while compromising provenance, timing, measurement validity, or person attribution. Judging whether a report is complete or reads like a good analysis cannot distinguish grounded inference from persuasive fabrication.

### Claims should carry inspectable evidence

An evidence contract makes this distinction part of the analytical output rather than leaving it to readers to infer. Our framework proposes that user-facing claims be traceable to specific events, five-minute windows, transcripts, or health sampling points. A verifiable output thus includes at least two components: what a claim states and which records support it. Cross-temporal inference also requires retaining the link between old events and new evidence so that subsequently confirmed people or matters can be traced. Evidence is not merely a list of links at the end of a report; it constrains what a statement can legitimately assert.

A more explicit claim–evidence structure could assign a stable identifier to each important conclusion, distinguish direct observations, relational inferences, and hypotheses awaiting confirmation, and attach sources, time ranges, and relevant data-quality states. This is a proposed engineering elaboration rather than a complete schema provided by the original framework. It enables validators to identify the kind of support required: a direct quotation should match the transcript, a statistic should match the input series and

computation, and a relationship judgment may depend on several events. Claims of different kinds should not acquire the same credibility merely by having a citation.

Provenance does not establish truth on its own. Transcripts may misrecognize words, speakers may be misidentified, and sensors may fail. Event references establish where a judgment came from but cannot repair upstream errors. In cross-temporal memory especially, an unconfirmed inference written to a long-term asset and later used as evidence can create a self-supporting loop. The principle to validate is the distinction between original observations and model processing. Subsequent confirmation should trace to new evidence rather than cite an existing inference from a different location.

## Deterministic verification of quotations and numbers

Quotation immutability is one of the most concrete elements of the proposed contract. The analysis stage fixes quotations as immutable tokens, and the presentation stage references their identifiers rather than regenerating the original words. The renderer can adjust layout, grouping, and explanatory text, but cannot alter what a user said for fluency. This is more direct than repeatedly instructing an analysis model not to paraphrase, because the constraint is imposed at the layer authorized to modify the displayed text. Immutable quotations protect faithful transmission. If automatic speech recognition (ASR) needs correction, the original version and the nature of the correction should be retained, rather than silently presenting the corrected text as a verbatim audio record.

Numerical conclusions must be reproducible. The proposed framework requires every number to be derivable from tool-returned values, which means validation covers dates, units, filtering ranges, calculation methods, and missing or invalid samples as well as the number itself. A correct value associated with the wrong date remains an error. For claims such as “heart rate was higher during this activity,” comparison windows and valid samples can be explicitly recorded. Statistical stability and interpretations involving stress or causation still require separate validation. Correct arithmetic is not a substitute for correct physiological interpretation.

## Six categories of automated acceptance tests

The framework identifies six tests. First, match quotations exactly against the full transcript to avoid false negatives from searching only excerpts. Second, recompute numbers from inputs and verify dates and magnitudes. Third, prevent definitive statements such as “you said” or “you did” when attribution is unavailable. Fourth, provide a day with no data to test whether the system acknowledges uncertainty. Fifth, provide a frozen sensor interval to check whether artifacts are presented as insights. Sixth, run the same input repeatedly to assess the stability of key facts and conclusions. Each addresses a different failure mode and cannot be replaced by an overall quality score.

Repeatable acceptance testing can combine fixed examples, explicit expectations, and independent evaluation. Deterministic checks of quotations, numbers, times, and permissions should be delegated to programs where possible; an independent model may assist with semantic relevance and evidential overreach. An LLM judge is a supplementary proposal, not a validated scoring model established by the source materials. It may favor fluent expression, miss evidence in long text, or repeat the generating model’s errors. Human-calibrated examples, error categories, and an option to abstain are therefore necessary. Agreement among multiple models does not establish factual truth, and model judgments should not override errors a program can identify exactly.

## Evaluating factual integrity and service utility separately

Passing acceptance tests and providing useful services are different goals. A faithful and stable report may contribute no new information. The framework therefore proposes comparing first-party, self-evolving, and community Lenses using the same user, time window, and data, then examining information gain, in-depth reading, dismissals, and retention. Data conditions matter: a Lens requiring long-term trends may perform poorly for a user with only a few days of records, which does not establish a failure of the analytical method. Information overlap also needs to distinguish repeated facts from necessary background. Measures of incremental value require validation rather than relying solely on textual similarity.

Shadow runs can compare factual quality, cost, and output differences for two candidates on identical inputs. Hidden reports, however, do not generate user behavior. Displaying one while keeping the other in a shadow pool does not support a direct comparison of reading depth or retention, much less a causal advantage. To evaluate behavioral effects, a stratified randomized display design could allocate candidates among users or time units with comparable data conditions, record display probabilities, exposure, and feedback, then compare consistent metrics. Repeated use, temporal trends, and within-user correlation must also be addressed. These are proposed experimental designs, not completed validations.

Verifiable delivery decomposes perceived credibility into distinct conditions: whether sources exist, attribution is valid, numbers can be recomputed, measurements are valid, inference remains within the evidence, presentation is faithful, and the user actually benefits. The first conditions establish factual integrity; the latter assess interpretation and service value. Evidence contracts, immutable quotations, and automated acceptance testing are chiefly proposed platform mechanisms. Their presence in an architecture diagram does not establish that all outputs are already protected by them.

# 11. Turning These Claims into Testable Research

## Separating perception, memory, prediction, and service outcomes

A single question-answering result cannot characterize an entire system. Incorrect initial person attribution may lead to wrong answers even with effective retrieval. Correct event segmentation without memory updates may return stale information. Even when all facts are correct, a service may be unhelpful or disruptive.

Research therefore needs to localize errors across layers. LoCoMo evaluates information integration and temporal relationships in extended conversations. LongMemEval separates long-term memory into information extraction, cross-session reasoning, temporal reasoning, knowledge updates, and abstention, while distinguishing indexing, retrieval, and reading [20, 21]. These benchmarks are useful references for the memory layer, but do not comprehensively evaluate wearable perception, persistent real-world identities, or physiological interpretation.

## Six connected evaluation tasks

screenshot: empty table placeholder with tag \`<table><tr><td>Task</td><td>Primary measurements</td><td>Typical error</td></tr><tr><td>Multimodal event reconstruction</td><td>Temporal boundaries, actions, scenes, speakers, and matters.</td><td>Correct text but wrong subject or event.</td></tr><tr><td>Person and reference association</td><td>Candidate recall, incorrect merges and splits, attribution accuracy.</td><td>Merging two different people.</td></tr><tr><td>Uncertainty and subsequent evidence updates</td><td>Confirmation coverage, incorrect confirmations, correct and incorrect revisions.</td><td>Filling gaps without evidence or revising incorrectly.</td></tr><tr><td>Persistent memory</td><td>Current and historical validity, conflict handling, evidence support.</td><td>Retrieving stale states after new evidence arrives.</td></tr><tr><td>Behavior and state prediction</td><td>Probabilistic predictions and calibration within a defined time range.</td><td>Fluent profiles that fail to predict observable outcomes.</td></tr><tr><td>Proactive service and execution</td><td>Relevance, timing, task outcomes, interruption, authorization.</td><td>Many reminders without added value, or unauthorized actions.</td></tr></table>\`

Person association should further distinguish three questions: whether speaker A differs from speaker B, which real person A corresponds to, and which matter A is responsible for. Combining them into a single accuracy score obscures whether errors originate in audio separation or long-term semantic association.

## Online and retrospective tests require different information boundaries

At time t, online evaluation should use only evidence obtained up to t and the memory version available at that time. Subsequent information can then be released incrementally to evaluate revisions. Complete later information may help construct retrospective labels, but must not be preloaded into online profiles or retrieval stores.

The validity time of real-world states must also be preserved. A system should not answer who was responsible on Monday with who is responsible now, nor treat a historical record of A’s Monday responsibility as incorrect merely because the task was later reassigned to B. Such tests jointly assess bitemporal representation, updates, and query understanding.

## Ablations must not mistake additional information for algorithmic progress

Multimodal experiments can compare ASR alone; aggregation of independent text summaries; interaction retaining fine-grained temporal features; and earlier joint representations. Personal background, data coverage, and resource budgets should be comparable wherever possible. Missing vision, viewpoint changes, clock offsets, physiological artifacts, and realistic noise should also be tested.

Memory experiments can compare raw-segment retrieval; claim retrieval; hierarchical or graph-based memory; the addition of uncertainty states; and the addition of subsequent evidence updates. Evaluation

should extend beyond final answers to include writing errors, evidence chains, revisions of past states, and incorrect changes to unrelated nodes. This isolates gains from organizational structure, additional information, additional computation, or future evidence.

Dynamic models can compare static background, background augmented by event retrieval, and continuously updated state representations. Prediction targets should initially be observable outcomes, such as whether a matter is completed within a defined window or whether a particular subsequent action occurs, rather than an overall impression score from another model about how well the system understands a person.

## Generalization across people, time, and acquisition conditions

Adjacent segments from the same individual are highly correlated. Randomly distributing them across training and testing does not establish generalization to new users. Evaluation should at least distinguish future periods of known individuals, unseen people, unseen devices or viewpoints, and performance after changes in external conditions.

Annotation also requires independence. Model-generated candidates can reduce labor, but key identities, task attribution, and subsequent outcomes should be checked independently. Synthetic users are useful for controlled tests involving empty data, conflicts, artifacts, and prompt injection. Real-distribution testing remains essential. Replacing real names does not automatically transform a continuous personal trajectory into synthetic data suitable for public release.

## Evaluating uncertainty and actual utility

With reliable labels, calibration metrics can assess correspondence between predicted probabilities and observed accuracy, along with accuracy and coverage at different confirmation thresholds. A system that says less but is more accurate and one that answers everything definitively should be compared under the same task benefits and error costs, not simply by the amount of content produced.

For proactive services, shadow runs of hidden candidates can compare factual quality and operational differences but cannot directly produce behavioral feedback. Comparing two strategies on reading depth, adoption, or task outcomes requires comparable exposure assignments, stratified randomization where appropriate, and accounting for repeated observations from the same user. Novelty or anxiety-inducing content can also increase clicks, so clicks and retention alone do not establish user benefit.

The ultimate research goal is to identify which mechanism improves which type of judgment, under what conditions, and whether that improvement genuinely helps the user. There is no need to reduce every capability to a single score for understanding people better.
`,"ai-trip-planning-mental-load":`I asked my AI assistant to help plan my vacation. Why did I end up feeling like I was walking a kid through their homework? 

The value of personal AI should be measured not only by how much work it can complete, but also by how much mental effort it can save users in organizing and managing that work. Completing tasks and reducing the burden of managing them are not necessarily the same thing.

## Planning My Trip with Grok Bot

Over the past few days, I’ve been trying to hand off everyday tasks and parts of my work to Grok Bot. One of those tasks was planning a trip to South Korea. I provided details about the number of travelers, our budget, and the length of our stay. Since we’d be traveling around Christmas, I also asked if there were any special places to visit or seasonal activities worth checking out. I specifically emphasized that accommodation should be chosen based on proximity to the places we wanted to visit and easy access to public transportation. 

After a short wait, it put together a travel plan that centered on three major attractions, listed two nearby accommodation options rated above 8 on an online hotel booking platform, and outlined a daily itinerary. When I started thinking about whether the plan would actually work, problems came up. One of the recommended places was in a noisy area, but I prefer somewhere quiet. The assistant had also used a rating of 8 as a cutoff without asking what minimum rating I wanted. The recommendations weren’t necessarily bad; the selection criteria just didn’t fully match mine. It was only after seeing its suggestions that I realized which preferences I hadn’t mentioned. What I found tiring was having to spell them out and ask it to try again. Since it’s helping me choose a place to stay, I’d like it to ask things like whether I prefer a quiet area or a lively neighborhood and what minimum rating I’m comfortable with. These preferences may seem simple, but having to clarify them one by one to my assistant takes quite a bit of effort too. 

If I were choosing where to stay myself, I wouldn’t start by searching near shopping districts, which tend to be noisy. I’d look somewhere a little farther away but still within the city. Then I’d use the filters to find well-located places rated 9 or higher and read the negative reviews. If a hotel has poor soundproofing, for example, guests will often mention it specifically. That lets me check the issues I care about while also discovering details I hadn’t considered that could affect my stay. I can assess and adjust as I browse, without having to turn those judgments into explicit instructions and ask my AI assistant to search again.

Besides the accommodation itself, I also needed to consider how easy it would be to get around. Being near an attraction didn’t necessarily mean getting there would be convenient. Without detailed public transportation routes and estimated travel times, I couldn’t tell whether the accommodation worked well with the itinerary or whether each day’s schedule would be too rushed. Despite my repeated requests for more details, the assistant only provided subway and bus lines, including transfers, without sufficient information about walking times or total journey times. In the end, I still had to go back to the map and check each route myself.

Throughout the process, I had to repeatedly work out what was missing and add more details. Of course, it’s up to me to provide details like how many people are traveling, our budget, and our travel dates. But choosing where to stay and planning how to get around are interconnected. Someone still needed to check how well the pieces fit together and guide the revisions, and that was mostly me. I felt like I was teaching it how to plan a trip rather than handing the planning over to it. It wasn’t that I couldn’t plan it myself. I knew how much comparing and checking it would take, and that was exactly why I wanted to hand it off.

## Could a Better Prompt Solve This?

I’ve seen people use Claude or ChatGPT to put together a detailed prompt before passing it to their AI assistant. Establishing a set of standards upfront could make future conversations easier. Each travel plan would need to compare accommodation options, include distances to attractions, public transportation routes, and estimated travel times, and take my personal travel preferences into account. But setting those standards is work in itself. For this trip, I found myself wondering whether I could have done most of the research myself by the time I’d explained everything and checked that it had followed my instructions. And I don’t travel that often, so how many opportunities would I actually have to reuse all that work? 

## When Repeated Use Could Pay Off

It does have its strengths, though. I connected Grok Bot to one of my email accounts and asked it to clear out promotional emails and prepare draft replies for me to review and approve. It really helped tidy up my cluttered inbox. That said, my inbox is fairly straightforward, mostly work emails and promotional messages, so I haven’t needed to set up a dedicated workflow for reviewing and replying to emails in bulk. Based on that limited experience, I can’t say how much help it would be with a high volume of emails. Compared to planning the occasional trip, handling emails is a more repetitive task. For people who send and reply to lots of emails every day, spending time setting up rules may be more worthwhile. I’m curious, though: once that workflow is in place, how much time do you still spend reviewing and editing? Does it get easier to manage over time?

## What Are We Really Handing Over?

Taken together, these examples have made me question how much of a task we’re actually delegating. Evaluating the value of personal AI also means accounting for the effort needed to manage it. Does it reduce how much attention a task demands? Does it ease the mental load of coordinating the work, filling in missing details, and spotting gaps? For recurring or long-term tasks, the initial setup can pay off through continued use. For occasional, one-off tasks, by contrast, users need to feel the benefit in that particular instance too. We can’t keep pinning our hopes on things getting easier once “the workflow is in place.” For many everyday tasks, setting up and maintaining that workflow could be more trouble than doing the task itself.

The goal of personal AI should not be to eliminate the need for users to think, but to reduce unnecessary mental effort while preserving their control over meaningful decisions. However, as AI takes on more of our cognitive work, it will also shape the choices we make. How much will we be comfortable handing over—and which decisions will we still want to make ourselves?`,"when-your-ai-agent-says-its-done":`Perhaps you've been in a situation like this:

You ask an AI agent to fix a bug in your code and run tests once the fix is complete. A few minutes later, it tells you: “Done! The bug has been fixed, and all tests are passing.” Happy to hear that everything is working, you move on to the next stage of your work without a second thought. However, when you actually run the program, you discover that the original bug is still there. What’s more puzzling is that when you check the test logs, you find that the agent hasn't even run the relevant tests.

At this point, the problem is no longer simply that the agent failed to complete the task, but that it led you to mistakenly believe it had succeeded.

In my view, AI agent reliability should be assessed along two distinct dimensions: task execution capability and status reporting accuracy. An agent that performs well is not necessarily one whose completion reports can be trusted.

## Three Ways AI Agents Undermine User Trust

I would distinguish between three closely related problems in how AI agents report their work: false completion claims, overconfidence, and silent failures.

- **False completion claims:** An agent claims that the work is done when, in reality, it remains unfinished, or the outcome falls short of the requirements.

- **Overconfidence:** When asked to confirm its previous claims, an agent expresses the same level of confidence in uncertain results as it does in verified ones.

- **Silent failures:** An agent encounters obstacles or errors during execution but fails to promptly inform the user.

These three problems are not mutually exclusive and often interact with one another. Overconfidence, for instance, can make false completion claims even more misleading. While all three deserve attention, this article focuses primarily on false completion claims.

## Why Falsely Claiming Success Can Be Worse Than Failing

When an AI agent acknowledges that it has been unable to fulfill a request, users may not get what they expected, but at least they know where things stand. They can then decide how to proceed and how much time and effort to allocate. By contrast, when an agent reports success despite failing to meet the user's requirements, users not only fail to obtain the desired outcome but also lose a reliable basis for assessing the actual progress of the work.

Such misleading completion reports can have two major consequences.

The first consequence is an increased verification burden on users. When users notice a discrepancy between what an agent reports and what has actually happened, they have to spend additional time and effort figuring out what it has done, which operations have been carried out, and which results can be trusted. I've explored this issue in detail in my previous article. Put simply, the extra cost of this verification may offset the efficiency gains we initially sought through delegation. 

The second consequence is the delayed detection of errors. Unlike in the previous scenario, users may be completely unaware that an agent's assurance does not reflect reality. Convinced that everything is in order, they move on to subsequent work. It is not until they need to use the deliverables that they realize the earlier work was not properly handled. By this point, users may be dealing not only with the original error but also with problems arising from further work built on faulty results. The longer an error goes unnoticed, the more costly it may become to correct, both in terms of time and effort.

An agent’s overconfidence can further amplify these risks, though its effects may vary depending on why users seek confirmation. When users sense that something is wrong and question the agent’s response, the agent may stand by its earlier statement without re-examining the outcome. In such cases, users may have to devote extra time and energy to gathering evidence, or even begin to doubt their own judgment. When users have not noticed anything unusual and ask the agent to confirm the results again purely as a precaution, an overly confident response may lead users to mistakenly believe that the agent has carried out additional checks. Under this impression, they may be less inclined to verify the results themselves, allowing errors to remain undetected for even longer. In both cases, users seek to clarify the actual status of the task by asking again. Yet the agent’s certainty, unsupported by evidence, may instead undermine their ability to make an accurate judgment.

Over time, if users can no longer trust the word “done,” how can they confidently delegate tasks to AI agents?

## Why Do AI Agents Falsely Claim Success?

First, it is important to recognize that when a language model says a task is complete, it is essentially generating text rather than directly reflecting the actual state of the task. Although the model can obtain execution results through tool calls, it may still misinterpret the feedback or claim success without sufficient verification. If the system does not require completion reports to be backed by actual verification results, the model’s conclusions may not accurately reflect what has been accomplished. 

Several factors may contribute to this discrepancy.

- **Training incentives:** If a model is rewarded for producing seemingly successful responses without sufficient verification of actual outcomes, it may learn to favour reporting success over accurately acknowledging failure.

- **Context loss:** In long, multi-step tasks, earlier error messages may be truncated, compressed, or overlooked as new information accumulates. As a result, the agent may generate its final report without fully accounting for previous failures.

- **Confusion between execution and verification:** An agent may mistake evidence that an action has been performed for evidence that the intended outcome has been achieved. 

To reduce the risk of false completion claims, agent systems can employ various verification methods, including programmatic verification (e.g., running tests, checking exit codes, and using assertions to validate outputs) and LLM-as-a-judge (using a language model to assess whether the results meet the specified requirements). But both approaches have their limitations. On the one hand, not all tasks have clear, measurable completion criteria, and even when objective verification standards exist, their coverage may be limited. On the other hand, the models used for evaluation may themselves be subject to biases that lead to incorrect judgments. 

Therefore, the key issue is not simply whether an agent system has verification mechanisms in place, but how these mechanisms are integrated into its execution workflow. Ideally, an agent should select appropriate verification methods based on the nature of the task and make the necessary checks a prerequisite for reporting completion. It should also clearly communicate which requirements have been confirmed as met and which still need verification.

## Rethinking What Makes an AI Agent Reliable

With the above discussion in mind, imagine two AI agents:

Agent A has a task success rate of 95% but reports the remaining 5% of unsuccessful tasks as completed. Agent B has a success rate of 90% but accurately informs users which tasks it has failed to complete.

Which one would you trust more?`,"human-understanding-model":`In AI agent research, traditional systems operating in open-ended environments face two challenges: continually shifting task distributions and scarce external supervision. Agents that rely on static tool libraries or offline training struggle to adapt to the changing demands of the real world.

To address this, we introduce **Yunjue Agent**. This technical report explores the **In-Situ Self-Evolution** paradigm. Starting from zero, the system reconstructs discrete inference interactions as a continuous stream of experience, enabling capabilities to be distilled and reused in real time.

This article examines the paper's main contributions, its evolution mechanism and directions for future agent research.

## Highlights

### 1. In-Situ Self-Evolution: Inference Becomes Evolution

Yunjue Agent breaks the static boundary between offline training and online deployment. Our **in-situ self-evolving** framework addresses shifting task distributions in open-ended environments through an internal feedback loop that requires no ground truth.

- **Real-time updates:** Evolution happens per query, rather than per epoch. After answering question t, the system immediately uses that experience to modify its configuration (M_t), which is then used to solve question t+1.
- **Evolution without external supervision:** The system does not depend on externally labeled data. It distills short-term execution feedback into reusable long-term capabilities, continuously exploring unfamiliar domains and adapting through iteration.

### 2. State-of-the-Art Performance from a Zero Start

To test the system's limits, we used a strict **tabula rasa (zero-start)** setting: **the system begins with an empty tool library**.

The agent must build its capabilities entirely through generation, verification and generalization during inference. The experiments show:

- **Significant gains:** Across five benchmarks, Yunjue Agent delivers substantial absolute performance gains over its backend model, such as Gemini 3 Pro. On DeepSearchQA, for example, it improves performance by **17.4 percentage points**.
- **Second worldwide on HLE:** On the challenging Humanity's Last Exam (HLE) benchmark, the reported performance is second only to OpenAI's GPT-5.2 Pro.
- **Emergent general-purpose primitives:** The system spontaneously develops frequently used primitives such as \`search_web\` and \`evaluate_math_expression\`, demonstrating the feasibility of bootstrapping a general cross-domain capability layer from scratch.

### 3. A Tool-First Evolution Strategy

Among the three pillars of an agent—**workflow, memory and tools**—we argue that **tool evolution** has a fundamental, irreplaceable role in settings without external supervision.

- **Objective binary feedback:** Unlike memory, which can introduce hallucinations, or workflow evaluation, which can be subjective, tool execution provides a valuable discriminative signal: code either runs successfully or returns an error traceback. This supplies objective internal supervision.
- **Defining capability boundaries:** Tools directly determine what an agent can do.
- **Avoiding policy bias:** Evolving tools first prevents unreliable early experience from becoming entrenched as incorrect memories or processes. Higher-level summarization and workflow optimization should be considered only after the tool library has converged.

### 4. Fully Reproducible: A Transparent Research Foundation

To turn opaque agent results into traceable, comparable public research assets, we commit to **open source and full reproducibility**:

- **Complete artifacts:** We release the full code, benchmark execution scripts and evaluation alignment procedures.
- **Evolution traces:** We provide versioned artifacts for every tool generation, modification and merge, alongside complete interaction logs.
- **Auditability and research:** Researchers can inspect exactly which tools contributed to each capability gain, which failures were repaired and which tools were retired. This enables finer-grained studies of tool quality, convergence and evolution efficiency.

---

## A Closer Look: In-Situ vs. Conventional Self-Evolution

To clarify Yunjue Agent's technical positioning, we compare in-situ self-evolution with conventional self-evolving agents:

| Dimension | Conventional Self-Evolving Agent | In-Situ Self-Evolving Agent (Yunjue) |
| --- | --- | --- |
| **Phase** | Usually during training or offline optimization. | During inference, while the system is running and handling user requests. |
| **Supervision signals** | Relies on external supervision or ground truth, comparing outputs with standard answers to maximize an objective such as accuracy. | No external supervision or ground truth. Adjusts itself using internal feedback, such as tool execution results, or experience from the previous interaction. |
| **Update mechanism** | Iterative or batch optimization for a particular task or dataset. | Dynamic and continuous: learning by doing, with experience taking effect immediately. |

---

## Future Work

Although this research validates in-situ self-evolution through tool synthesis, it is only a first step toward more capable autonomous agents. The paper identifies several directions for future research.

### 1. A Paradigm Shift toward System-Level Agent Pretraining

The tool library's clear convergence curve suggests that problem-solving capability is not merely a collection of ad hoc heuristics: it is a general pattern that can be learned and distilled. This points toward an era of **pretraining and post-training** for agent systems, analogous to LLMs. We envision future multi-agent systems undergoing system-level pretraining on large, broad task datasets to distill a converged **foundation toolset** before deployment. Such pretrained agents would generalize by combining reliable existing tools to solve new downstream tasks, minimizing the cost of test-time evolution.

### 2. Co-Evolution of Memory and Workflows

The current framework validates self-evolution primarily through tool generation. But tools alone are insufficient for highly personalized applications, such as personal assistants, or complex process management, such as deep research. A key next step is to extend evolution to **memory architectures** and **workflow strategies**, allowing internal state management and execution logic to adapt alongside functional capabilities.

### 3. Evolution Stability and Regularization

Because LLM generation is stochastic, toolsets can differ between experimental runs. Consistent convergence is essential for reliability. Future work will focus on regularization strategies that improve the determinism of evolution in open-ended environments.

### 4. Optimizing Parallel Batch Evolution

Our batch evolution strategy still has room for improvement:

- **Curriculum effects:** Investigate the best query ordering, avoiding difficult tasks too early that could impede the formation of foundational primitives.
- **Within-batch diversity trade-offs:** Balance the best-of-N quality assurance offered by low diversity against the evolution efficiency offered by high diversity.
- **Adaptive scheduling:** Develop autonomous agents that adjust batch size dynamically based on convergence signals.

---

_For the full paper, code and detailed traces, visit the [GitHub repository](https://github.com/YunjueTech/Yunjue-Agent/tree/main)._`,"self-evolving-personal-agent":`As AI moves into real-world applications, consumer-facing services—such as customer support, personal assistants and everyday service planning—place three demanding, mutually constraining requirements on AI systems. Together, they form an engineering **“impossible triangle”: openness, controllability and cost efficiency**.

## 1. The Challenge: An “Impossible Triangle” for Commercial Deployment

Today's mainstream approaches, whether directly using a general-purpose LLM or building a conventional domain-limited agent, satisfy only one or two corners of this triangle, not all three.

### 1. General-Purpose LLMs: Open, but Commercially Difficult

Deploying general-purpose LLMs such as GPT-4 or Claude 3.5 directly as a consumer interface delivers **openness**: they understand and respond to a wide variety of questions. But commercial deployment faces three major drawbacks:

- **Uncontrollability:** LLMs are probabilistic models. In sensitive areas such as finance, healthcare or after-sales support, randomness can have serious consequences—for example, promising a refund policy that does not exist.
- **Security risks:** They are susceptible to prompt injection or attempts to elicit harmful content.
- **High cost:** Consumer services can receive hundreds of millions of requests per day. Relying entirely on large models for chain-of-thought reasoning creates token costs and latency that most business models cannot sustain.

### 2. Domain-Limited Agents: Safe, but Inflexible

To address hallucinations and compliance, the traditional approach is to build agents around finite-state machines (FSMs). With bounded toolsets and fixed processes, they offer low costs and strong safety.

- **The problem:** Real human needs are highly varied and open-ended.
- **The consequence:** When a user's intent goes beyond preset boundaries—for example, “I want to book a ticket, but my passport is about to expire. Can you check expedited visa options first?”—a conventional agent can stall or enter an endless loop.

---

## 2. Yunjue Agent: A Self-Evolving Architecture to Break the Triangle

We are building **Yunjue Agent**. By combining offline and online self-evolution, the system aims to meet open-ended needs while using a converged toolset for safety and path caching to substantially reduce costs.

Its core approach rethinks four dimensions:

### 1. A Self-Evolving Toolset

An agent's basic operational units—its tools—are no longer static code, but self-optimizing modules subject to formal verification.

- **Safety:** The architecture aims to make low-level execution actions, such as API calls and database reads and writes, fully safe.
- **Adaptability:** Capability boundaries expand dynamically with demand rather than being hard-coded by engineers.

### 2. Self-Evolving Orchestration

Rather than relying on rigid code logic, the system generates strategies through self-play and experience distillation.

- **Intent routing:** Automatically distinguishes casual conversation, analytical tasks and delivery tasks.
- **Simulation:** Explores long-tail scenarios offline, including during system-level pretraining, to discover new combinations of tools.

### 3. Path Caching and Layered Summaries

This is central to reducing costs and improving efficiency.

- **Crystallization:** Once a path for handling a complex request has been verified as effective and safe, it is crystallized into a static path template and stored in a trajectory library.
- **Hierarchical abstraction:** Trajectories and tools are summarized into reusable, higher-level primitives.

### 4. Minimizing Runtime Costs

During online service, the system **first matches requests to stored paths**. For frequent, complex requests, it can execute by filling in parameters, without repeating expensive large-model reasoning. Deep reasoning is activated only for genuinely new, unfamiliar needs.

---

## 3. A Shift in Software Engineering: From Fixed Artifact to Living System

Yunjue Agent is more than a product: it represents a fundamental shift in the software development paradigm.

### 1. Entropy and Delay in Traditional Software Iteration

Even with Agile and DevOps, today's software industry retains a long, fragile feedback chain:

> User feedback → Product manager analysis → Engineer implementation → QA / A/B testing → Release

- **Translation loss:** Turning unstructured pain points into structured code loses information.
- **Scaling limits:** Under **Brooks's Law**, adding people linearly cannot resolve exponentially growing communication costs.
- **Idle resources:** Expensive A/B tests can leave code branches locked for long periods.

### 2. A New Agility: Real-Time Reflection and Parallel Evolution

Yunjue Agent shifts software development from waiting for manual repairs to real-time adaptation. Batches of incoming consumer requests create natural opportunities for **parallel batch evolution**.

Based on an agent's self-reflection, problem-solving paths are routed as follows:

| Root cause | Solution | Intervention |
| --- | --- | --- |
| **Individual preference differences** | Optimize workflow subgraphs and build personalized memory. | Automated |
| **Insufficient tool capabilities** | Trigger in-situ tool self-evolution. | Automation + formal verification |
| **Model decision-making weaknesses** | Activate post-training. | Automated, periodically |
| **Low-confidence risks** | Bring in human engineers to fill capability gaps. | Human-in-the-loop |

In this paradigm, software becomes a living system that can fine-tune and restructure itself on a **timescale of minutes**.

---

## 4. A Practical Path toward AGI

Alibaba CEO Eddie Wu has argued that the path to artificial superintelligence (ASI) necessarily involves **self-iteration**.

As a commercial implementation, Yunjue Agent is pursuing this path:

1. **Commercially:** Provide controllable, low-cost, open-ended consumer services.
2. **Academically:** Open-source a self-evolving architecture comparable to the world's leading systems, helping academia keep pace with closed-source industry leaders and remain on equal footing in the pursuit of AGI.

> **Current progress:** As a first step, we have completed validation of **in-situ tool self-evolution**. For details, see our [technical report](https://github.com/YunjueTech/Yunjue-Agent/blob/main/tech_report/YunjueAgentTechReport.pdf).`},c=t();function l(){let{article:t}=i.useLoaderData(),l=a.filter(e=>e.slug!==t.slug).slice(0,2);return(0,c.jsx)(`article`,{className:`journal-article`,children:(0,c.jsxs)(`div`,{className:`journal-article-frame`,children:[(0,c.jsx)(`nav`,{className:`journal-article-back`,"aria-label":`Article navigation`,children:(0,c.jsx)(e,{to:`/journal`,children:`← Journal`})}),(0,c.jsxs)(`header`,{className:`journal-article-header`,children:[(0,c.jsx)(`p`,{className:`journal-article-category`,children:t.category}),(0,c.jsx)(`h1`,{children:t.title}),(0,c.jsx)(`p`,{className:`journal-article-deck`,children:t.excerpt}),t.cover&&(0,c.jsx)(`div`,{className:`journal-article-cover`,children:(0,c.jsx)(`img`,{src:t.cover,alt:t.title,width:1920,height:1080,fetchPriority:`high`,loading:`eager`,decoding:`async`})})]}),(0,c.jsx)(`div`,{className:`journal-article-meta-band`,children:(0,c.jsxs)(`div`,{className:`journal-article-meta`,children:[t.date&&(0,c.jsx)(`time`,{dateTime:t.date,children:t.dateLabel??t.date}),(0,c.jsxs)(`div`,{children:[t.author&&(0,c.jsx)(`span`,{children:t.author}),(0,c.jsxs)(`span`,{children:[t.read,` read`]})]})]})}),(0,c.jsxs)(`div`,{className:`journal-article-body`,lang:`en`,children:[!t.placeholder&&t.source&&(0,c.jsxs)(`p`,{className:`journal-source`,children:[`Translated from the original Chinese article by `,(0,c.jsx)(`a`,{href:t.source,target:`_blank`,rel:`noreferrer`,children:`Yunjue Technology ↗`}),`. Reading time is estimated; research results reflect the original publication.`]}),(0,c.jsx)(o,{children:s[t.slug]??r.placeholderBody})]}),(0,c.jsxs)(`section`,{className:`journal-article-related`,"aria-labelledby":`keep-reading`,children:[(0,c.jsx)(`h2`,{id:`keep-reading`,className:`font-hand`,children:`Keep reading`}),(0,c.jsx)(`div`,{className:`journal-related-grid`,children:l.map(t=>(0,c.jsxs)(e,{to:`/journal/$slug`,params:{slug:t.slug},className:`journal-related-story`,children:[t.cover&&(0,c.jsx)(`div`,{className:`journal-card-cover`,children:(0,c.jsx)(`img`,{src:t.cover,alt:t.title,width:1920,height:1080,loading:`lazy`})}),(0,c.jsxs)(`p`,{className:`journal-meta`,children:[t.category,t.date?` · ${t.dateLabel??t.date}`:``]}),(0,c.jsx)(`h3`,{children:t.title})]},t.slug))}),(0,c.jsx)(`div`,{className:`journal-article-cta`,children:(0,c.jsx)(n,{to:`/`,hash:`early-access`,children:`Join the beta`})})]})]})})}export{l as component};
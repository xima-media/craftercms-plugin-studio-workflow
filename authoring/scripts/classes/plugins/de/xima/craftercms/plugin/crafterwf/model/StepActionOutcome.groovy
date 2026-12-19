package plugins.de.xima.craftercms.plugin.crafterwf.model

/**
 * What has to happen to a package after the action of the step it entered has run, as decided by the step action and
 * carried out by the package service, which alone moves and removes packages.
 *
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
class StepActionOutcome {

    /** The package stays on the step, because the step has no action or its action needs no follow-up. */
    static final String NONE = 'none'
    /** The action succeeded and the package moves on to the success step in {@link #targetStep}. */
    static final String ADVANCE = 'advance'
    /** The step removes the package, which the package service does. */
    static final String REMOVE = 'remove'
    /** The action failed for the reason in {@link #message} and the package goes back to the step it came from. */
    static final String FAILED = 'failed'

    /** One of {@link #NONE}, {@link #ADVANCE}, {@link #REMOVE} or {@link #FAILED}. */
    final String kind
    /** The success step as stored in the definition, set only for {@link #ADVANCE}. */
    final Map targetStep
    /** The English failure reason for the audit log and the user, set only for {@link #FAILED}. */
    final String message
    /** True when the step action has already written its audit entry, so the failure gets none of its own. */
    final boolean alreadyAudited

    private StepActionOutcome(String kind, Map targetStep, String message, boolean alreadyAudited) {
        this.kind = kind
        this.targetStep = targetStep
        this.message = message
        this.alreadyAudited = alreadyAudited
    }

    /**
     * Creates the outcome that leaves the package on its step.
     *
     * @return an outcome of kind {@link #NONE}.
     */
    static StepActionOutcome none() {
        return new StepActionOutcome(NONE, null, null, false)
    }

    /**
     * Creates the outcome that moves the package on to the success step.
     *
     * @param targetStep the success step as stored in the definition, with its `id`, required.
     * @return an outcome of kind {@link #ADVANCE}.
     */
    static StepActionOutcome advance(Map targetStep) {
        return new StepActionOutcome(ADVANCE, targetStep, null, false)
    }

    /**
     * Creates the outcome that removes the package.
     *
     * @return an outcome of kind {@link #REMOVE}.
     */
    static StepActionOutcome remove() {
        return new StepActionOutcome(REMOVE, null, null, false)
    }

    /**
     * Creates the outcome of a failed action.
     *
     * @param message the English failure reason, which the package service extends when it moves the package back.
     * @param alreadyAudited true when the step action has already written its audit entry for this run.
     * @return an outcome of kind {@link #FAILED}.
     */
    static StepActionOutcome failed(String message, boolean alreadyAudited = false) {
        return new StepActionOutcome(FAILED, null, message, alreadyAudited)
    }
}

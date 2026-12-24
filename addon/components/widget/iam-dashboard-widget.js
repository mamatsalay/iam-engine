import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { inject as service } from '@ember/service';
import { task } from 'ember-concurrency';
import translate from '@fleetbase/ember-ui/utils/translate';

export default class WidgetIamDashboardWidgetComponent extends Component {
    @service fetch;

    @tracked data = null;
    @tracked error = null;

    constructor() {
        super(...arguments);
        this.load.perform();
    }

    get params() {
        return this.args.params ?? {};
    }

    @task *load() {
        try {
            this.data = yield this.fetch.get(`metrics/iam/${this.args.endpoint}`, this.params);
            this.error = null;
        } catch (error) {
            this.error = error?.message ?? translate('iam-js.unable-to-load-widget', 'Unable to load widget');
        }
    }
}

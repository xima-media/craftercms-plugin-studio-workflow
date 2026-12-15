package plugins.de.xima.craftercms.plugin.crafterwf

import plugins.de.xima.craftercms.plugin.crafterwf.rest.InvalidInputException
import spock.lang.Specification

class WorkflowContextSpec extends Specification {

    def 'requireJsonBody returns the parsed object'() {
        expect:
        WorkflowContext.requireJsonBody(request('{"workflowPackageId": "p1", "index": 2}')) ==
            [workflowPackageId: 'p1', index: 2]
    }

    def 'requireJsonBody reads an empty body as an empty object'() {
        expect:
        WorkflowContext.requireJsonBody(request(text)) == [:]

        where:
        text << ['', '   ']
    }

    def 'requireJsonBody rejects #description with 400 INVALID_PARAMETER for the body'() {
        when:
        WorkflowContext.requireJsonBody(request(text))

        then:
        def e = thrown(InvalidInputException)
        e.status == 400
        e.code == 'INVALID_PARAMETER'
        e.params == [name: 'body']

        where:
        description   | text
        'broken JSON' | '{"workflowPackageId": '
        'an array'    | '["p1"]'
        'a string'    | '"p1"'
    }

    private static Map request(String text) {
        return [reader: new BufferedReader(new StringReader(text))]
    }
}
